// One in-flight save, with a follow-up save for edits made during the request.
// The same version is never sent concurrently by this editor instance.
export class SaveQueue {
    // A draft that opens with content nobody has saved yet (unsaved) starts dirty.
    constructor({ read, send, version, unsaved = false, onSaving = () => {}, onSaved = () => {}, onError = () => {} }) {
        Object.assign(this, { read, send, version, onSaving, onSaved, onError });
        this.saved = unsaved ? null : JSON.stringify(read());
        this.running = null;
        this.blocked = false;
    }

    get dirty() {
        return JSON.stringify(this.read()) !== this.saved;
    }

    acceptCurrent() {
        this.saved = JSON.stringify(this.read());
    }

    flush() {
        if (this.running) return this.running;
        this.running = this.run().finally(() => {
            this.running = null;
        });
        return this.running;
    }

    async run() {
        if (this.blocked) throw new Error('Resolve the conflict before saving.');
        while (this.dirty) {
            const draft = structuredClone(this.read());
            const serialized = JSON.stringify(draft);
            this.onSaving();
            try {
                const result = await this.send({ ...draft, version: this.version });
                this.version = result.version;
                this.saved = serialized;
                this.onSaved(result, draft);
            } catch (error) {
                if (error.status === 409 || error.status === 404) this.blocked = true;
                this.onError(error);
                throw error;
            }
        }
    }
}
