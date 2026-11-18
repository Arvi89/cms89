import {after,afterEach,before,test} from 'node:test';
import assert from 'node:assert/strict';
import {compileComponent,createTestDom} from './helpers/svelte.js';
const settle=()=>new Promise(resolve=>setTimeout(resolve,25));
let dom,window,publishing,reading,mountPublication,mountReading;
const mounted=[];
function mount(create,props){
    const target=window.document.createElement('div');window.document.body.append(target);
    mounted.push({target,dispose:create(target,props)});return target;
}
function button(target,label){return [...target.querySelectorAll('button')].find(node=>node.textContent.trim()===label);}
before(async()=>{
    publishing=await compileComponent('frontend/cms/PublicationPanel.svelte');
    reading=await compileComponent('frontend/cms/PostReadingSettings.svelte');
    dom=createTestDom('https://cms.test/admin/editor/posts/example');window=dom.window;
    mountPublication=(await publishing.load()).mountComponent;mountReading=(await reading.load()).mountComponent;
});
afterEach(async()=>{for(const item of mounted.splice(0)){await item.dispose();item.target.remove();}await settle();});
after(async()=>{try{await dom?.cleanup();}finally{await publishing?.cleanup();await reading?.cleanup();}});
test('publication actions flush pending saves and send the latest saved version',async()=>{
    const calls=[],busy=[];let prepared=false;
    const target=mount(mountPublication,{
        timezone:'Europe/Paris',version:2,
        load:async()=>({schedule:null,preview:null}),
        prepare:async()=>{calls.push('save');prepared=true;return 3;},
        submit:async data=>{assert.ok(prepared);calls.push(data);return{schedule:{at:'2030-06-01T08:00:00Z',status:'scheduled',version:3},preview:null};},
        onbusy:value=>busy.push(value),
    });
    await settle();const date=target.querySelector('input[type=datetime-local]');date.value='2030-06-01T10:00';date.dispatchEvent(new window.Event('input',{bubbles:true}));await settle();
    button(target,'Schedule publication').click();await settle();
    assert.deepEqual(calls,['save',{action:'schedule',version:3,at:'2030-06-01T10:00',days:7}]);
    assert.deepEqual(busy,[true,false]);assert.match(target.textContent,/This saved version is scheduled/);
    assert.equal(target.querySelector('input[type=datetime-local]').value,'2030-06-01T10:00');
});
test('a failed save prevents scheduling and leaves a useful error',async()=>{
    let sent=false;const target=mount(mountPublication,{load:async()=>({schedule:null,preview:null}),prepare:async()=>{throw new Error('Resolve the edit conflict first.');},submit:async()=>{sent=true;}});
    await settle();button(target,'Create preview link').click();await settle();
    assert.equal(sent,false);assert.match(target.querySelector('[role=alert]').textContent,/edit conflict/);
    assert.equal(button(target,'Create preview link').disabled,false);
});
test('preview links can be replaced and revoked without changing document content',async()=>{
    const calls=[];let preview={url:'https://cms.test/preview/one',expiresAt:'2030-06-01T08:00:00Z',version:2};
    const target=mount(mountPublication,{load:async()=>({schedule:null,preview}),prepare:async()=>2,submit:async data=>{calls.push(data.action);return{schedule:null,preview:null};}});
    await settle();assert.equal(target.querySelector('input[type=url]').readOnly,true);
    button(target,'Revoke link').click();await settle();assert.deepEqual(calls,['revoke']);assert.equal(target.querySelector('input[type=url]'),null);
});
test('reading settings support inline series creation and an independent table of contents',async()=>{
    const changes=[],requests=[],busy=[];
    const target=mount(mountReading,{value:{seriesId:null,showToc:false},options:[],manageUrl:'/admin/posts/series',
        request:async(method,data)=>{requests.push({method,data});return{id:'a'.repeat(32),title:data.title};},
        onchange:value=>changes.push(value),onbusy:value=>busy.push(value),
    });
    target.querySelector('input[type=checkbox]').click();await settle();assert.deepEqual(changes[0],{seriesId:null,showToc:true});
    button(target,'Create series').click();await settle();
    const field=target.querySelector('dialog input');field.value='Building a CMS';field.dispatchEvent(new window.Event('input',{bubbles:true}));await settle();
    button(target,'Create and select').click();await settle();
    assert.deepEqual(requests,[{method:'POST',data:{title:'Building a CMS'}}]);
    assert.equal(changes.at(-1).seriesId,'a'.repeat(32));assert.deepEqual(busy,[true,false]);
    assert.equal(target.querySelector('dialog').open,false);
    assert.equal(target.querySelector('a').getAttribute('href'),'/admin/posts/series');
});
