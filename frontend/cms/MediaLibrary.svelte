<script>
    import { onMount, tick, untrack } from 'svelte';
    import { insertImage, updateImage, updateImageAt } from '../editor/core/image-block.js';
    import { insertMedia, updateMedia, updateMediaAt } from '../editor/core/media-block.js';
    import MediaUpload from './MediaUpload.svelte';
    import MediaVideoLink from './MediaVideoLink.svelte';
    import { MediaUploadQueue } from './upload-queue.js';
    import MediaItems from './MediaItems.svelte';
    import MediaAssetDetails from './MediaAssetDetails.svelte';
    import ImageAdjustmentControls from '../editor/components/ImageAdjustmentControls.svelte';
    import { mediaItemUrl, assetIdFromSource, mergeMediaPage, formatImageSize, LatestMediaRequest, mediaKind, mediaKindLabel } from './media-picker.js';

    let {editor = null,media,config,index = null,position = null,range = null,onclose = () => {},standalone = false,onSelectImage = null,onSelectImages = null,maxSelection = 20,excludedIds = [],selectionLabel = 'Use featured image',initialImage = null,kind = 'image',initialSource = '',onCreateGallery = null} = $props();
    const instanceId = $props.id();
    const contentLabel = $derived(config.mediaContentLabel || (config.mediaContentType === 'post' ? 'post' : 'page'));
    const usageEditUrl = usage => usage.type === 'site' ? config.siteSettingsUrl : usage.type === 'page' ? config.pageEditUrl : usage.type === 'post' ? config.postEditUrl : usage.type === 'gallery' ? config.galleryEditUrl : usage.type === 'pattern' ? config.patternEditUrl : usage.type === 'theme' ? config.themeAreasUrl : null;
    let dialog = $state();
    let browserPanel=$state();
    let placementPanel=$state();
    let bulkPanel=$state();
    let tab = $state('library');
    const requestedKind=$derived(standalone ? 'all' : (typeof onSelectImage === 'function' || typeof onSelectImages === 'function') ? 'image' : kind === 'file' ? 'document' : kind);
    let kindFilter=$state(untrack(()=>standalone ? 'all' : (typeof onSelectImage === 'function' || typeof onSelectImages === 'function') ? 'image' : kind === 'file' ? 'document' : kind));
    let source = $state('');
    let displayTitle=$state('');
    let originalName=$state('');
    let fileBytes=$state(0);
    let mediaId=$state('');
    let videoSource=$state('');
    let videoName=$state('');
    let videoPlaying=$state(false);
    let videoPanel=$state();
    let uploadProgress=$state('');
    let checkingUploadSession=$state(false);
    let uploadPanel=$state();
    let uploadDiscardPanel=$state();
    let uploadDiscard=$state.raw(null);
    let uploadRows=$state.raw([]);
    let uploadUnselected=0;
    const unfinishedUploads=$derived(uploadRows.some(item=>['queued','uploading','stopped'].includes(item.status) || (item.status==='failed' && item.retryable)));
    const uploadContinueLabel=$derived(standalone ? 'View uploaded files' : multiple ? 'Review selected images' : 'Continue to '+(requestedKind==='document' ? 'PDF' : 'image')+' details');
    let alt = $state('');
    let caption = $state('');
    let size = $state('full');
    let adjustments = $state.raw({width:null,rotation:0,flipX:false,flipY:false,imageAlign:'center'});
    let naturalWidth = $state(null);
    let naturalHeight = $state(null);
    let selected = $state.raw(null);
    let folders = $state.raw([]);
    let items = $state.raw([]);
    let filter = $state.raw({kind:'all'});
    let search = $state('');
    let total = $state(0);
    let nextOffset = $state(0);
    let loading = $state(false);
    let libraryError = $state('');
    let folderError = $state('');
    let error = $state('');
    let uploading = $state(false);
    let folderBusy = $state(false);
    let moving = $state(false);
    let applying = $state(false);
    let moveFolder = $state('');
    let newFolderName = $state('');
    let renameFolderName = $state('');
    let savedNotice = $state('');
    let searchTimer;
    let writeController;
    let destroyed = false;
    const libraryRequest = new LatestMediaRequest();
    const detailRequest = new LatestMediaRequest();
    const folderRequest = new LatestMediaRequest();
    const multiple = $derived(typeof onSelectImages === 'function');
    const selecting = $derived(typeof onSelectImage === 'function' || multiple);
    const selectionLimit = $derived(Math.max(1,Math.min(20,Number.isInteger(maxSelection) ? maxSelection : 20)));
    let selectedImages = $state.raw([]);
    let sort=$state('newest');
    let usage=$state('all');
    let status=$state('active');
    const viewKey='cms89.media.view';
    function readView(){try{return localStorage.getItem(viewKey)==='list'?'list':'grid';}catch{return 'grid';}}
    let view=$state(untrack(readView));
    let bulkMode=$state(false);
    let bulkItems=$state.raw([]);
    let bulkFolder=$state('__choose__');
    let bulkBusy=$state(false);
    let bulkError=$state('');
    let bulkConflict=$state(false);
    let metadataDirty=$state(false);
    let assetDetails=$state();
    let archivedCandidate=$state.raw(null);
    const bulkLimit=60;
    const canCreateGallery=$derived(!!onCreateGallery && bulkItems.length>0 && bulkItems.length<=20 && bulkItems.every(item=>mediaKind(item)==='image' && !item.archived));

    const isSelected = item => standalone && bulkMode ? bulkItems.some(selected=>selected.id===item.id) : multiple ? selectedImages.some(image=>image.id === item.id) : source === item.src;
    const editing = $derived(!standalone && !selecting && (position !== null || index !== null));
    const targetNode=untrack(()=>position !== null ? editor?.state.doc.nodeAt(position) : index !== null ? editor?.state.doc.maybeChild(index) : null);
    const targetStillCurrent=()=>position !== null ? editor.state.doc.nodeAt(position) === targetNode : editor.state.doc.maybeChild(index) === targetNode;
    const hasDimensions = $derived(Number.isInteger(naturalWidth) && naturalWidth > 0 && Number.isInteger(naturalHeight) && naturalHeight > 0 && naturalWidth * naturalHeight <= 20000000);
    const previewAspect = $derived(hasDimensions ? ([90,270].includes(adjustments.rotation) ? naturalHeight / naturalWidth : naturalWidth / naturalHeight) : 1);

    function rememberDimensions(width,height,force = false) {
        if ((hasDimensions && !force) || !Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width * height > 20000000) return;
        naturalWidth = width;
        naturalHeight = height;
    }
    // Browser intrinsic dimensions include camera orientation; raw library pixels may not.
    function previewLoaded(event) {
        const image = event.currentTarget;
        if (image.currentSrc && image.currentSrc !== new URL(source,window.location.href).href) return;
        rememberDimensions(image.naturalWidth,image.naturalHeight,true);
    }
    function readAdjustments(attrs) {
        adjustments = {
            width:Number.isInteger(attrs.width) && attrs.width >= 10 && attrs.width <= 100 ? attrs.width : null,
            rotation:[0,90,180,270].includes(attrs.rotation) ? attrs.rotation : 0,
            flipX:attrs.flipX === true,
            flipY:attrs.flipY === true,
            imageAlign:['left','center','right'].includes(attrs.imageAlign) ? attrs.imageAlign : 'center',
        };
        rememberDimensions(attrs.naturalWidth,attrs.naturalHeight);
    }

    const busy = $derived(uploading || checkingUploadSession || folderBusy || moving || applying || bulkBusy);
    const activeFolder = $derived(filter.kind === 'folder' ? folders.find(folder=>folder.id === filter.id) : null);
    const allLabel=$derived(requestedKind === 'image' ? 'All images' : requestedKind === 'document' ? 'All PDFs' : requestedKind === 'video' ? 'All videos' : 'All media');
    const filterLabel = $derived(filter.kind === 'page' ? 'Used in this ' + contentLabel : filter.kind === 'unfiled' ? 'No collection' : activeFolder?.name || allLabel);
    const selectedKind=$derived(selected ? mediaKind(selected) : requestedKind);
    const tabs=$derived(['library',...(requestedKind !== 'video' ? ['upload'] : []),...(['all','video'].includes(requestedKind) ? ['video'] : [])]);
    const insertLabel=$derived(selectedKind === 'video' ? 'video' : selectedKind === 'document' ? 'PDF' : 'image');

    async function loadImages(reset = true) {
        clearTimeout(searchTimer);
        loading = true;
        libraryError = '';
        if (reset) {items=[];total=0;nextOffset=0;}
        const offset = reset ? 0 : nextOffset;
        try {
            const response = await libraryRequest.run(signal=>media.list({filter,search,offset,pageId:config.page?.id,contentType:config.mediaContentType || 'page',kind:kindFilter === 'all' ? null : kindFilter,sort,usage,status},{signal}));
            if (response.stale || destroyed) return;
            const page = response.value;
            const compatible=page.items.filter(item=>kindFilter === 'all' || mediaKind(item) === kindFilter);
            items = reset ? compatible : mergeMediaPage(items,compatible);
            total = page.total;
            nextOffset = page.offset + page.items.length;
            if (selected && !metadataDirty) {
                const updated = page.items.find(item=>item.id === selected.id);
                if (updated && (!Number.isInteger(selected.version) || (Number.isInteger(updated.version) && updated.version>=selected.version))) selected = updated;
            }
            loading = false;
        } catch (reason) {
            if (destroyed) return;
            libraryError = reason.message === 'Failed to fetch' ? 'Could not reach the media library. Check your connection and retry.' : reason.message;
            loading = false;
        }
    }

    async function loadFolders() {
        folderError = '';
        try {
            const response = await folderRequest.run(signal=>media.folders({signal}));
            if (response.stale || destroyed) return;
            folders = response.value;
            if (filter.kind === 'folder' && !renameFolderName) renameFolderName = folders.find(folder=>folder.id === filter.id)?.name || '';
        } catch (reason) {
            if (!destroyed) folderError = reason.message;
        }
    }

    async function loadDetails(src,id = assetIdFromSource(src)) {
        if (!id) return;
        try {
            const response = await detailRequest.run(signal=>media.item(id,{signal}));
            if (response.stale || destroyed || src !== source) return;
            selected = response.value;
            moveFolder = selected.folderId || '';
        } catch (reason) {
            if (reason.status !== 404 && !destroyed) savedNotice = 'Placement details are available here; library information could not be loaded.';
        }
    }

    function chooseFilter(value) {
        clearBulk();
        filter = value;
        renameFolderName = value.kind === 'folder' ? folders.find(folder=>folder.id === value.id)?.name || '' : '';
        loadImages(true);
    }

    function searchChanged(event) {
        clearBulk();
        search = event.currentTarget.value;
        libraryRequest.cancel();
        loading = true;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(()=>loadImages(true),300);
    }

    function chooseImage(item,addOnly = false) {
        if(standalone && bulkMode){toggleBulkItem(item);return true;}
        if(standalone && item.src!==source && assetDetails){
            assetDetails.requestLeave(()=>selectImage(item,addOnly));
            return true;
        }
        return selectImage(item,addOnly);
    }
    function selectImage(item,addOnly = false) {
        if(item.archived && !standalone && !(editing && source===item.src) && !(selecting && initialImage?.src===item.src)){
            archivedCandidate=item;
            error='This item is archived. Restore it before adding it to new content.';
            savedNotice='';
            return false;
        }
        if (requestedKind !== 'all' && mediaKind(item) !== requestedKind) return;
        if (multiple) {
            if (excludedIds.includes(item.id)) return;
            const exists=selectedImages.some(image=>image.id === item.id);
            if (!exists && selectedImages.length >= selectionLimit) {error='Choose up to '+selectionLimit+' images. Remove a selection to add another.';return;}
            selectedImages=exists ? (addOnly ? selectedImages : selectedImages.filter(image=>image.id !== item.id)) : [...selectedImages,item];
        }
        detailRequest.cancel();
        const changedSource = source !== item.src;
        if (changedSource) {
            alt=item.alt || '';
            caption=item.caption || '';
            displayTitle=item.name;
            adjustments = {...adjustments,rotation:0,flipX:false,flipY:false};
            naturalWidth = null; naturalHeight = null;
        }
        selected = item;
        rememberDimensions(item.width,item.height);
        source = item.src;
        moveFolder = item.folderId || '';
        originalName=item.filename || item.name;
        fileBytes=item.bytes || 0;
        mediaId=item.id;
        videoPlaying=false;
        error = '';
        savedNotice = '';
        archivedCandidate=null;
        metadataDirty=false;
        if(!multiple)tick().then(()=>{if(window.innerWidth<=720){placementPanel?.scrollIntoView({behavior:'smooth',block:'start'});placementPanel?.focus({preventScroll:true});}});
        return true;
    }

    function showBulkActions(){bulkPanel?.scrollIntoView({behavior:'smooth',block:'start'});bulkPanel?.focus({preventScroll:true});}
    function backToLibrary(){browserPanel?.scrollIntoView({behavior:'smooth',block:'start'});browserPanel?.focus({preventScroll:true});}
    function clearBulk(){bulkItems=[];bulkFolder='__choose__';bulkConflict=false;bulkError='';}
    function changeView(value){view=value;try{localStorage.setItem(viewKey,value);}catch{}}
    function changeQuery(key,value){
        clearBulk();
        if(key==='sort')sort=value;
        else if(key==='usage')usage=value;
        else status=value;
        loadImages(true);
    }
    function toggleBulk(){
        const apply=()=>{metadataDirty=false;bulkMode=!bulkMode;clearBulk();};
        if(assetDetails)assetDetails.requestLeave(apply);else apply();
    }
    function toggleBulkItem(item){
        if(bulkItems.some(selected=>selected.id===item.id))bulkItems=bulkItems.filter(selected=>selected.id!==item.id);
        else if(bulkItems.length>=bulkLimit)bulkError='Choose up to '+bulkLimit+' files for one action.';
        else {bulkItems=[...bulkItems,item];bulkError='';}
    }
    function selectVisible(){
        bulkItems=items.slice(0,bulkLimit);
        bulkError=items.length>bulkLimit ? 'Selected the first '+bulkLimit+' visible files. Run one batch, then select more.' : '';
    }
    async function runBatch(action){
        if(busy || !bulkItems.length || bulkConflict)return;
        bulkBusy=true;bulkError='';
        try{
            const count=bulkItems.length;
            await media.batch({items:bulkItems.map(({id,version})=>({id,version})),action,...(action==='move'?{folderId:bulkFolder||null}:{})});
            clearBulk();selected=null;source='';metadataDirty=false;
            savedNotice=count+' '+(count===1?'file':'files')+(action==='move'?' organized.':action==='archive'?' archived. Existing content keeps working.':' restored.');
            await Promise.all([loadImages(true),loadFolders()]);
        }catch(reason){
            bulkConflict=reason.status===409;
            bulkError=bulkConflict ? 'Some selected files changed. Your selection is still here. Reload the library and review them before retrying.' : reason.message || 'The selected files could not be updated.';
        }finally{bulkBusy=false;}
    }
    function reloadBulk(){clearBulk();loadImages(true);}
    function createGallery(){
        if(!canCreateGallery || busy)return;
        onCreateGallery([...bulkItems]);
    }
    function updatedItem(item){
        const wasArchived=selected?.archived;
        selected=item;
        source=item.src;
        displayTitle=item.name;originalName=item.filename || item.name;
        items=items.map(existing=>existing.id===item.id?item:existing);
        metadataDirty=false;
        savedNotice=item.archived ? 'Media archived. Existing content keeps working.' : wasArchived ? 'Media restored.' : 'Library details saved.';
        loadImages(true);loadFolders();
    }
    async function reloadSelected(){
        if(!selected)return;
        try{const result=await media.item(selected.id);updatedItem(result);}
        catch(reason){error=reason.message || 'The latest details could not be loaded.';}
    }
    async function restoreCandidate(){
        if(!archivedCandidate || busy)return;
        moving=true;error='';
        try{
            const item=await media.restoreItem(archivedCandidate.id,archivedCandidate.version);
            archivedCandidate=null;
            selectImage(item);
            savedNotice='Media restored. It is ready to reuse.';
            await loadImages(true);
        }catch(reason){error=reason.message || 'The item could not be restored.';}
        finally{moving=false;}
    }
    function confirmUploadDiscard(title,label,next) {
        uploadDiscard={title,label,next};
        tick().then(()=>{uploadDiscardPanel?.scrollIntoView({behavior:'smooth',block:'nearest'});uploadDiscardPanel?.focus({preventScroll:true});});
        return false;
    }
    function discardUploadBatch() {
        const next=uploadDiscard?.next;
        uploadDiscard=null;
        next?.();
    }
    function keepUploadBatch() {
        uploadDiscard=null;
        tick().then(()=>uploadPanel?.focusResults());
    }
    export function requestClose(next = onclose){
        if(folderBusy || moving || applying || bulkBusy)return false;
        const leave=()=>{
            if(uploading || unfinishedUploads)return confirmUploadDiscard('Leave unfinished uploads?',uploading || checkingUploadSession ? 'Stop and close' : 'Leave uploads',()=>{stopUpload();next?.();});
            stopUpload();next?.();return true;
        };
        if(assetDetails)return assetDetails.requestLeave(leave);
        return leave();
    }
    $effect(()=>{
        if(!uploading && !unfinishedUploads)return;
        const beforeUnload=event=>{event.preventDefault();event.returnValue='';};
        window.addEventListener('beforeunload',beforeUnload);
        return()=>window.removeEventListener('beforeunload',beforeUnload);
    });

    async function folderAction(rename = false) {
        if (busy) return;
        const name = (rename ? renameFolderName : newFolderName).trim();
        if (!name) { folderError = 'Give the collection a name.'; return; }
        folderBusy = true;
        folderError = '';
        try {
            const folder = await (rename ? media.renameFolder(filter.id,name) : media.createFolder(name));
            folders = [...folders.filter(existing=>existing.id !== folder.id),folder].sort((left,right)=>left.name.localeCompare(right.name));
            if (!rename) newFolderName='';
            loadFolders();
            chooseFilter({kind:'folder',id:folder.id});
        } catch (reason) { folderError = reason.message; }
        finally { folderBusy = false; }
    }

    async function moveImage() {
        if (busy || !selected) return;
        moving = true;
        error = '';
        try {
            selected = await media.move(selected.id,moveFolder || null,selected.version);
            savedNotice = 'Collection updated. Existing placements keep working.';
            loadFolders();
            loadImages(true);
        } catch (reason) { error = reason.message; }
        finally { moving = false; }
    }

    const uploadQueue=new MediaUploadQueue({
        upload:(file,folderId,options)=>media.upload(file,folderId,options),
        onState:state=>{uploadRows=state.items;uploading=state.running;uploadProgress=state.progress;},
        onItem:item=>{
            if(multiple && !selectedImages.some(image=>image.id===item.id) && selectedImages.length>=selectionLimit)uploadUnselected++;
            else chooseImage(item,true);
        },
        onComplete:async summary=>{
            if(destroyed)return;
            const failures=summary.items.filter(item=>item.status==='failed');
            error=failures.length ? failures.length+' '+(failures.length===1?'file could':'files could')+' not be uploaded. See the per-file results above.' : '';
            if(archivedCandidate)error='This item is archived. Restore it before adding it to new content.';
            savedNotice=summary.saved ? (summary.saved===1?'File saved':summary.saved+' files saved')+' in your reusable media library.'+(uploadUnselected ? ' '+uploadUnselected+' extra '+(uploadUnselected===1?'image was':'images were')+' saved without selecting; your gallery selection is full.' : '') : '';
            if(summary.stopped)savedNotice+=(savedNotice?' ':'')+'Upload stopped. Completed files remain saved; retry unfinished files to continue.';
            if(summary.saved)loadFolders();
            await tick();
            if(!uploadDiscard && !uploading && tab==='upload')uploadPanel?.focusResults();
        },
    });
    async function beginUpload(files) {
        uploadQueue.clear();
        error='';savedNotice='';uploadUnselected=0;bulkMode=false;clearBulk();
        try {await uploadQueue.start(files,{folderId:filter.kind==='folder'?filter.id:null,kind:requestedKind});}
        catch(reason){error=reason.message;}
    }
    function upload(files) {
        if(busy || !files.length)return;
        if(files.length>20){error='Choose up to 20 files at a time. No files from this selection were uploaded.';return;}
        if(unfinishedUploads)return confirmUploadDiscard('Replace unfinished uploads?','Replace batch',()=>beginUpload(files));
        return beginUpload(files);
    }
    async function retryUpload(){
        if(busy)return;
        uploadDiscard=null;error='';savedNotice='';checkingUploadSession=true;
        const controller=new AbortController();
        writeController=controller;
        try{
            await media.refreshSession?.({signal:controller.signal});
            if(destroyed || controller.signal.aborted)return;
            checkingUploadSession=false;
            return await uploadQueue.retry();
        }catch(reason){
            if(!destroyed && !controller.signal.aborted){error=reason.message || 'Your session could not be checked. Please retry.';await tick();uploadPanel?.focusResults();}
        }finally{
            if(writeController===controller)writeController=null;
            checkingUploadSession=false;
        }
    }
    function clearUploads(){
        const clear=()=>{uploadQueue.clear();error='';savedNotice='';};
        if(unfinishedUploads)return confirmUploadDiscard('Clear unfinished uploads?','Clear batch',clear);
        clear();
    }
    async function viewUploaded(item = null){
        if(busy)return;
        if(item && selected?.id===item.id && selected.version>=item.version)item=selected;
        if(item && selectImage(item,true)===false)return;
        search='';usage='all';sort='newest';
        filter=uploadQueue.folderId ? {kind:'folder',id:uploadQueue.folderId} : {kind:'all'};
        status=standalone && selected?.archived ? 'archived' : 'active';
        if(standalone)kindFilter='all';
        tab='library';
        await tick();
        const panel=(standalone ? !!item : !multiple && source) ? placementPanel : browserPanel;
        panel?.scrollIntoView({behavior:'smooth',block:'start'});panel?.focus({preventScroll:true});
        await loadImages(true);
    }
    function stopUpload(){uploadQueue.stop();writeController?.abort();}

    function close() {
        if (folderBusy || moving || applying || bulkBusy) return;
        requestClose(onclose);
    }

    async function saveVideo() {
        if (busy || !videoSource.trim()) return;
        uploading=true;
        error='';savedNotice='';
        writeController=new AbortController();
        try {
            const item=await media.addVideo(videoSource.trim(),videoName.trim(),filter.kind === 'folder' ? filter.id : null,{signal:writeController.signal});
            if (destroyed || writeController.signal.aborted) return;
            chooseImage(item);
            savedNotice=item.archived ? (standalone ? 'This video is already archived. Restore it to reuse.' : '') : standalone ? 'Video saved. Reuse it from any page or post.' : 'Video saved in your library. Choose Insert video when you are ready.';
            if(item.archived && standalone)status='archived';
            videoSource='';videoName='';
            search='';
            if (filter.kind !== 'folder') filter={kind:'all'};
            if (standalone) kindFilter='video';
            tab='library';
            loadImages(true);
            loadFolders();
        } catch (reason) {
            if (!destroyed) error=reason.name === 'AbortError' ? 'The request was interrupted. Check the library before retrying.' : reason.message;
        } finally {
            uploading=false;
            writeController=null;
        }
    }

    async function showTab(value) {
        const apply=async()=>{
            metadataDirty=false;tab=value;
            if(value!=='library'){bulkMode=false;clearBulk();}
            await tick();
            if(value==='video')videoPanel?.focus();
        };
        if(value!==tab && assetDetails)assetDetails.requestLeave(apply);
        else await apply();
    }

    function chooseKind(value) {
        clearBulk();
        kindFilter=value;
        loadImages(true);
    }

    function apply(event) {
        event.preventDefault();
        if(busy || standalone)return;
        if(unfinishedUploads && (multiple ? selectedImages.length : source))return confirmUploadDiscard('Leave unfinished uploads?',multiple ? 'Add images and close' : 'Insert and close',commitMedia);
        commitMedia();
    }
    function commitMedia() {
        if (busy || standalone) return;
        error = '';
        if (multiple) {
            if (!selectedImages.length) {error='Choose at least one image.';return;}
            onSelectImages(selectedImages);
            onclose();
            return;
        }
        if (!source) { error = 'Choose media from the library or add something new.'; return; }
        applying = true;
        try {
            if(editing && !targetStillCurrent())throw new Error('This block changed. Close the picker and reopen its settings.');
            if (selectedKind === 'document' || selectedKind === 'video') {
                const nodeKind=selectedKind === 'document' ? 'file' : 'video';
                const attrs=selectedKind === 'document'
                    ? {src:source,name:originalName,title:displayTitle.trim() || originalName,size:fileBytes}
                    : {mediaId,src:source,title:displayTitle.trim() || originalName,caption};
                const changed=editor.chain().focus().command(editing ? (position !== null ? updateMediaAt(nodeKind,position,attrs) : updateMedia(nodeKind,index,attrs)) : insertMedia(nodeKind,attrs,range)).run();
                if (!changed) throw new Error('The media could not be inserted. Close the picker and try again.');
                onclose();
                return;
            }
            if ([90,270].includes(adjustments.rotation) && !hasDimensions) throw new Error('Wait for the image to load before saving its rotation.');
            const attrs = {src:source,alt,caption,size,...adjustments,naturalWidth:hasDimensions ? naturalWidth : null,naturalHeight:hasDimensions ? naturalHeight : null};
            if (selecting) {
                onSelectImage({src:source,alt,naturalWidth:hasDimensions ? naturalWidth : null,naturalHeight:hasDimensions ? naturalHeight : null});
                onclose();
                return;
            }
            const changed = editor.chain().focus().command(editing ? (position !== null ? updateImageAt(position,attrs) : updateImage(index,attrs)) : insertImage(attrs,range)).run();
            if (!changed) throw new Error('The image could not be inserted. Close the picker and try again.');
            onclose();
        } catch (reason) { error = reason.message; }
        finally { applying = false; }
    }

    async function tabKey(event) {
        if (busy || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        await showTab(tabs[(tabs.indexOf(tab)+(event.key === 'ArrowRight' ? 1 : tabs.length-1)) % tabs.length]);
        dialog.querySelector('[data-media-tab="' + tab + '"]')?.focus();
    }

    onMount(() => {
        if (selecting && initialImage) {
            source = initialImage.src;
            alt = initialImage.alt || '';
            rememberDimensions(initialImage.naturalWidth,initialImage.naturalHeight);
            loadDetails(source);
        }
        if (editing) {
            const attrs = targetNode?.attrs || {};
            source=attrs.src; caption=attrs.caption || '';
            if (requestedKind === 'image') {
                alt=attrs.alt;size=attrs.size;
                readAdjustments(attrs);
                loadDetails(source);
            } else {
                displayTitle=attrs.title || attrs.name || '';
                originalName=attrs.name || attrs.title || '';
                fileBytes=attrs.size || 0;
                mediaId=attrs.mediaId || '';
                loadDetails(source,mediaId || assetIdFromSource(source));
            }
        }
        filter={kind:'all'};
        if (initialSource && ['all','video'].includes(requestedKind)) {
            videoSource=initialSource;
            showTab('video');
        }
        if (!standalone) dialog.showModal();
        loadFolders();
        loadImages(true);
        return () => {
            destroyed = true;
            clearTimeout(searchTimer);
            libraryRequest.cancel(); detailRequest.cancel(); folderRequest.cancel();
            uploadQueue.dispose();
            writeController?.abort();
        };
    });
</script>

{#snippet libraryContent()}
    <form onsubmit={apply} aria-busy={busy}>
        {#if !standalone}
        <div class="image-dialog-heading">
            <div><p class="eyebrow">Your site’s media</p><h2>{editing ? 'Edit '+insertLabel : multiple ? 'Choose gallery images' : selecting ? (selectionLabel === 'Use featured image' ? 'Choose a featured image' : 'Choose an image') : requestedKind === 'video' ? 'Choose a video' : requestedKind === 'document' ? 'Choose a PDF' : 'Choose an image'}</h2><p class="media-library-intro">Upload once. Reuse across pages and posts. Collections are optional.</p></div>
            <button type="button" class="icon-button" aria-label={uploading ? "Stop upload and close media dialog" : "Close media dialog"} disabled={folderBusy || moving || applying} onclick={close}>×</button>
        </div>
        {/if}
        <div class="media-library-tabs" role="tablist" tabindex="-1" aria-label="Media source" onkeydown={tabKey}>
            {#each tabs as value}
                <button type="button" id={instanceId+'-media-tab-'+value} data-media-tab={value} role="tab" disabled={busy} aria-selected={tab === value} aria-controls={instanceId+'-media-panel-'+value} tabindex={tab === value ? 0 : -1} onclick={()=>showTab(value)}>{value === 'library' ? 'Library' : value === 'upload' ? 'Upload files' : 'Video link'}</button>
            {/each}
        </div>
        <div class="media-library-body" class:without-placement={tab!=='library'}>
            <div class="media-library-main">
                {#if tab === 'library'}
                    <div id={instanceId+'-media-panel-library'} class="media-library-panel" role="tabpanel" aria-labelledby={instanceId+'-media-tab-library'}>
                        <aside class="media-folder-sidebar" aria-label="Browse media">
                            <span class="media-section-label">Library</span>
                            <button type="button" class:active={filter.kind === 'all'} aria-pressed={filter.kind === 'all'} disabled={busy} onclick={()=>chooseFilter({kind:'all'})}>{allLabel}</button>
                            {#if !standalone && config.page?.version > 0}<button type="button" class:active={filter.kind === 'page'} aria-pressed={filter.kind === 'page'} disabled={busy} onclick={()=>chooseFilter({kind:'page'})}>{'Used in this ' + contentLabel}</button>{/if}
                            <button type="button" class:active={filter.kind === 'unfiled'} aria-pressed={filter.kind === 'unfiled'} disabled={busy} onclick={()=>chooseFilter({kind:'unfiled'})}>No collection</button>
                            <span class="media-section-label">Collections <small>Optional</small></span>
                            {#each folders as folder}
                                <button type="button" class:active={filter.kind === 'folder' && filter.id === folder.id} aria-pressed={filter.kind === 'folder' && filter.id === folder.id} disabled={busy} onclick={()=>chooseFilter({kind:'folder',id:folder.id})}><span>{folder.name}</span><small title={status==='archived' ? 'Archived media in this collection' : 'Active media in this collection'}>{status==='archived' ? folder.archivedCount ?? 0 : folder.count ?? 0}</small></button>
                            {/each}
                            <details class="media-collection-tools">
                                <summary>New collection</summary>
                                <div class="media-folder-create">
                                    <label for={instanceId+'-media-new-folder'}>Collection name</label>
                                    <input id={instanceId+'-media-new-folder'} type="text" maxlength="80" placeholder="For example, Brand assets" bind:value={newFolderName} disabled={busy} onkeydown={event=>{if(event.key === 'Enter'){event.preventDefault();folderAction();}}}>
                                    <button type="button" class="media-outline-button" disabled={busy || !newFolderName.trim()} onclick={()=>folderAction()}>{folderBusy ? 'Saving…' : 'Create collection'}</button>
                                </div>
                            </details>
                            {#if activeFolder}
                                <details class="media-collection-tools"><summary>Rename collection</summary>
                                    <div class="media-folder-create">
                                        <label for={instanceId+'-media-rename-folder'}>Collection name</label>
                                        <input id={instanceId+'-media-rename-folder'} type="text" maxlength="80" bind:value={renameFolderName} disabled={busy} onkeydown={event=>{if(event.key === 'Enter'){event.preventDefault();folderAction(true);}}}>
                                        <button type="button" class="media-outline-button" disabled={busy || !renameFolderName.trim() || renameFolderName.trim() === activeFolder.name} onclick={()=>folderAction(true)}>Save name</button>
                                    </div>
                                </details>
                            {/if}
                            {#if folderError}<p class="media-inline-error" role="alert">{folderError}</p><button type="button" class="media-text-button" onclick={loadFolders}>Reload collections</button>{/if}
                        </aside>
                        <section class="media-image-browser" bind:this={browserPanel} tabindex="-1" aria-label={filterLabel}>
                            <div class="media-browser-heading"><h3>{filterLabel}</h3><label class="sr-only" for={instanceId+'-media-image-search'}>Search media</label><input id={instanceId+'-media-image-search'} type="search" placeholder="Search media names" value={search} oninput={searchChanged} onkeydown={event=>{if(event.key === 'Enter'){event.preventDefault();loadImages(true);}}}></div>
                            {#if requestedKind === 'all'}
                            <div class="media-kind-filters" role="group" aria-label="Media type">
                                {#each [['all','All'],['image','Images'],['video','Videos'],['document','PDFs']] as entry}<button type="button" aria-pressed={kindFilter === entry[0]} disabled={busy} onclick={()=>chooseKind(entry[0])}>{entry[1]}</button>{/each}
                            </div>
                            {/if}
                            <div class="media-results-toolbar">
                                <div class="media-browse-controls">
                                    <label>Usage<select aria-label="Filter by usage" value={usage} disabled={busy} onchange={event=>changeQuery('usage',event.currentTarget.value)}><option value="all">Any usage</option><option value="unused">Unused</option><option value="live">Used in live content</option></select></label>
                                    <label>Sort<select aria-label="Sort media" value={sort} disabled={busy} onchange={event=>changeQuery('sort',event.currentTarget.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="name">Name A–Z</option><option value="size">Largest files</option></select></label>
                                </div>
                                <div class="media-view-controls" role="group" aria-label="Media view"><button type="button" aria-label="Grid view" aria-pressed={view==='grid'} onclick={()=>changeView('grid')}>▦ <span>Grid</span></button><button type="button" aria-label="List view" aria-pressed={view==='list'} onclick={()=>changeView('list')}>☷ <span>List</span></button></div>
                            </div>
                            {#if standalone}<div class="media-manage-toolbar"><div role="group" aria-label="Media status"><button type="button" aria-pressed={status==='active'} disabled={busy} onclick={()=>changeQuery('status','active')}>Active</button><button type="button" aria-pressed={status==='archived'} disabled={busy} onclick={()=>changeQuery('status','archived')}>Archived</button></div><button type="button" class="media-outline-button" disabled={busy} aria-pressed={bulkMode} onclick={toggleBulk}>{bulkMode ? 'Finish selection' : 'Select files'}</button></div>{/if}
                            {#if standalone && bulkMode}<div class="media-mobile-selection"><span role="status">{bulkItems.length} selected</span><button type="button" class="media-outline-button" aria-controls={instanceId+'-selected-files'} onclick={showBulkActions}>Actions ↓</button></div>{/if}
                            {#if filter.kind === 'page'}<p class="media-browser-note">Media used in the saved draft or live version of this {contentLabel}. New placements appear here after saving.</p>{/if}
                            {#if libraryError}<div class="media-library-error" role="alert"><p>{libraryError}</p><button type="button" class="media-outline-button" onclick={()=>loadImages(true)}>Retry loading media</button></div>{/if}
                            {#if !loading && !libraryError && !items.length}
                                <div class="media-library-empty"><span aria-hidden="true">▧</span><h4>{search ? 'No media matches your search.' : status==='archived' ? 'No archived media here.' : usage==='unused' ? 'No unused media here.' : filter.kind === 'page' ? 'No media saved on this ' + contentLabel + ' yet.' : 'There is room for something new.'}</h4><p>{filter.kind === 'page' ? 'Browse your site library, or add something new for this ' + contentLabel + '.' : 'Add a file or video to make it reusable across your site.'}</p><div>{#if requestedKind !== 'video'}<button type="button" class="media-outline-button" onclick={()=>showTab('upload')}>Upload files</button>{/if}{#if ['all','video'].includes(requestedKind)}<button type="button" class="media-outline-button" onclick={()=>showTab('video')}>Add video link</button>{/if}{#if filter.kind !== 'all'}<button type="button" class="media-text-button" onclick={()=>chooseFilter({kind:'all'})}>Browse {allLabel.toLowerCase()}</button>{/if}</div></div>
                            {/if}
                            <MediaItems {items} {view} {standalone} bulk={standalone && bulkMode} {busy} {excludedIds} {multiple} {isSelected} onchoose={chooseImage} />
                            {#if loading}<p class="media-loading" role="status">Loading media…</p>{/if}
                            {#if items.length}<div class="media-pagination"><span>{items.length} of {total} items</span>{#if nextOffset < total}<button type="button" class="media-outline-button" disabled={loading || busy} onclick={()=>loadImages(false)}>{loading ? 'Loading…' : 'Load more'}</button>{/if}</div>{/if}
                        </section>
                    </div>
                {:else}
                    <div id={instanceId+'-media-panel-'+tab} class="media-source-panel" role="tabpanel" aria-labelledby={instanceId+'-media-tab-'+tab}>
                        {#if tab === 'upload'}<MediaUpload bind:this={uploadPanel} kind={requestedKind} {busy} checkingSession={checkingUploadSession} collectionName={activeFolder?.name || ''} progress={uploadProgress} items={uploadRows} selectedIds={standalone ? [] : multiple ? selectedImages.map(item=>item.id) : selected ? [selected.id] : []} onfiles={upload} onstop={stopUpload} onretry={retryUpload} onclear={clearUploads} onview={viewUploaded} onreview={multiple ? null : viewUploaded} continueLabel={uploadContinueLabel} />
                        {:else}<MediaVideoLink bind:this={videoPanel} bind:url={videoSource} bind:name={videoName} {busy} onsave={saveVideo} />{/if}
                    </div>
                {/if}
            </div>
            {#if tab==='library' && standalone && bulkMode}
                <aside class="media-placement media-bulk-panel" id={instanceId+'-selected-files'} bind:this={bulkPanel} tabindex="-1" aria-label="Selected files">
                    <button type="button" class="media-text-button media-back-to-library" onclick={backToLibrary}>← Back to files</button>
                    <h3>{bulkItems.length} {bulkItems.length===1 ? 'file' : 'files'} selected</h3>
                    <div class="media-bulk-selection"><button type="button" class="media-text-button" disabled={busy || !items.length} onclick={selectVisible}>Select visible{items.length>bulkLimit ? ' (up to '+bulkLimit+')' : ''}</button><button type="button" class="media-text-button" disabled={busy || !bulkItems.length} onclick={clearBulk}>Clear selection</button></div>
                    <p class="media-bulk-note">Choose files in the results. Load more to include additional visible files.</p>
                    {#if bulkItems.length}
                        <ul class="media-bulk-names">{#each bulkItems.slice(0,5) as item}<li>{item.name}</li>{/each}{#if bulkItems.length>5}<li>+{bulkItems.length-5} more</li>{/if}</ul>
                        <label>Collection<select aria-label="Collection for selected files" bind:value={bulkFolder} disabled={busy}><option value="__choose__" disabled>Choose collection</option><option value="">No collection</option>{#each folders as folder}<option value={folder.id}>{folder.name}</option>{/each}</select></label>
                        <button type="button" class="media-outline-button" disabled={busy || bulkConflict || bulkFolder==='__choose__'} onclick={()=>runBatch('move')}>Move selected</button>
                        {#if status==='archived'}<button type="button" class="media-outline-button" disabled={busy || bulkConflict} onclick={()=>runBatch('restore')}>Restore selected</button>
                        {:else}<button type="button" class="media-outline-button" disabled={busy || bulkConflict} onclick={()=>runBatch('archive')}>Archive selected</button><p class="media-bulk-note">Archiving hides files from new selections. Existing content keeps working.</p>{/if}
                        {#if onCreateGallery}<button type="button" class="button button-small" disabled={busy || !canCreateGallery} onclick={createGallery}>Create gallery</button>{#if !canCreateGallery}<p class="media-bulk-note">Select 1–20 active images to create a gallery.</p>{/if}{/if}
                    {/if}
                    {#if bulkError}<div class="media-metadata-error" role="alert"><p>{bulkError}</p>{#if bulkConflict}<button type="button" class="media-outline-button" onclick={reloadBulk}>Reload library</button>{/if}</div>{/if}
                </aside>
            {:else if tab==='library'}
            <aside class="media-placement" bind:this={placementPanel} tabindex="-1" aria-label={standalone ? 'Media details' : selectedKind === 'image' ? 'Image placement' : 'Media placement'}>
                {#if source}
                    <button type="button" class="media-text-button media-back-to-library" onclick={backToLibrary}>← Back to library</button>
                    {#if selectedKind === 'image'}
                        {#if standalone || selecting}
                            <img class="media-manager-preview" src={standalone ? selected?.previewSrc || source : source} alt="" onload={previewLoaded}>
                        {:else}
                        <div class="image-adjustment-preview writing-document" style:--preview-max-width={hasDimensions ? (180 * previewAspect) + 'px' : '100%'}>
                            <figure class="content-image" data-size={size} data-rotation={adjustments.rotation || undefined} data-flip-x={adjustments.flipX ? 'true' : undefined} data-flip-y={adjustments.flipY ? 'true' : undefined} data-image-align={adjustments.imageAlign === 'center' ? undefined : adjustments.imageAlign} style={adjustments.width === null ? undefined : '--image-width:' + adjustments.width + '%'}>
                                <div class="image-frame" class:has-dimensions={hasDimensions} style={hasDimensions ? '--image-aspect:' + naturalWidth + ' / ' + naturalHeight + ';--image-ratio:' + (naturalWidth / naturalHeight) : undefined}><img src={source} alt={alt} onload={previewLoaded}></div>
                                {#if caption}<figcaption>{caption}</figcaption>{/if}
                            </figure>
                        </div>
                        {/if}
                    {:else if selectedKind === 'document'}
                        <div class="media-document-preview"><span aria-hidden="true">PDF</span><strong>{displayTitle || originalName}</strong><small>{formatImageSize(fileBytes)}</small>{#if !standalone || typeof media.updateItem!=='function'}<a class="media-outline-button" href={source} download={originalName || true}>Download PDF ↗</a>{/if}</div>
                    {:else if selectedKind === 'video'}
                        <div class="media-video-preview">
                            {#if videoPlaying && selected?.embedUrl}<iframe src={selected.embedUrl} title={displayTitle || 'Video preview'} allow="fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
                            {:else}<button type="button" aria-label="Preview video" disabled={busy || !selected?.embedUrl} onclick={()=>{videoPlaying=true;}}><span aria-hidden="true">▷</span>Preview video</button>{/if}
                        </div>
                        <p class="microcopy">{selected?.provider === 'vimeo' ? 'Vimeo' : 'YouTube'} video. The player loads only when you preview it.</p>
                    {/if}
                    {#if selected}<div class="media-selected-info"><strong>{selected.name}</strong><small>{mediaKindLabel(selected)}{#if selectedKind === 'image'} · {selected.width} × {selected.height}{/if}{#if selectedKind !== 'video'} · {formatImageSize(selected.bytes)}{/if}</small></div>{:else}<p class="media-selected-info">Current {contentLabel} {insertLabel}</p>{/if}
                    {#if !standalone}
                        {#if selectedKind === 'image' && multiple}
                            <p class="media-placement-note">Choose several images. Set their order, captions, and alternative text in the gallery's next step.</p>
                        {:else if selectedKind === 'image'}
                            <label>Alternative text<input maxlength="500" bind:value={alt} disabled={busy} placeholder="Describe what matters in the image"></label><p class="microcopy">Leave empty for decoration.</p>
                            {#if !selecting}
                                <label>Caption<input maxlength="1000" bind:value={caption} disabled={busy} placeholder="A little context, if it helps"></label>
                                <label>Display size<select value={size} disabled={busy} onchange={event=>{size=event.currentTarget.value;adjustments={...adjustments,width:null};}}><option value="full">Full content width</option><option value="medium">Medium</option><option value="small">Small</option></select></label>
                                <ImageAdjustmentControls bind:value={adjustments} bind:size disabled={busy} canRotate={hasDimensions} />
                                <p class="media-placement-note">Caption, alternative text, alignment, and sizing apply to this placement only.</p>
                            {:else}<p class="media-placement-note">{selectionLabel === 'Use featured image' ? 'Used as this post’s header and card thumbnail. The library original stays unchanged.' : 'The image is reused without changing its other placements.'}</p>{/if}
                        {:else}
                            <label>{selectedKind === 'document' ? 'Link text' : 'Video title'}<input maxlength="200" bind:value={displayTitle} disabled={busy} placeholder={originalName}></label>
                            {#if selectedKind === 'video'}<label>Caption<input maxlength="1000" bind:value={caption} disabled={busy} placeholder="A little context, if it helps"></label>{/if}
                            <p class="media-placement-note">{selectedKind === 'document' ? 'Readers get a clear download card with the document name and size.' : 'The video is embedded responsively. Title and caption apply to this placement.'}</p>
                        {/if}
                    {:else if selected && typeof media.updateItem==='function'}
                        {#key selected.id+':'+selected.version}
                            <MediaAssetDetails bind:this={assetDetails} item={selected} {media} onupdated={updatedItem} onreload={reloadSelected} ondirtychange={value=>{metadataDirty=value;}} />
                        {/key}
                    {:else if selected}
                        <dl class="media-file-details"><div><dt>Type</dt><dd>{selectedKind === 'video' ? mediaKindLabel(selected) : selected.mimeType}</dd></div>{#if selected.createdAt}<div><dt>Added</dt><dd>{new Intl.DateTimeFormat(undefined,{dateStyle:'medium'}).format(new Date(selected.createdAt))}</dd></div>{/if}</dl>
                        <p class="media-placement-note">Placement text and presentation are set when you insert this item into content.</p>
                    {/if}
                    {#if selected}
                        <details class="media-selected-folder"><summary>Organize in a collection</summary><label>Collection<select bind:value={moveFolder} disabled={busy || metadataDirty || selected.archived}><option value="">No collection</option>{#each folders as folder}<option value={folder.id}>{folder.name}</option>{/each}</select></label><button type="button" class="media-outline-button" disabled={busy || metadataDirty || selected.archived || moveFolder === (selected.folderId || '')} onclick={moveImage}>{moving ? 'Saving…' : 'Update collection'}</button></details>
                        <div class="media-usage"><span class="media-section-label">Used in</span>{#if selected.usages?.length}<ul>{#each selected.usages as usage}<li>{#if standalone && usageEditUrl(usage)}<a href={mediaItemUrl(usageEditUrl(usage),usage.id)}>{usage.title}</a>{:else}<strong>{usage.title}</strong>{/if}<small>{usage.type === 'page' ? 'Page' : usage.type === 'post' ? 'Post' : usage.type === 'gallery' ? 'Gallery' : usage.type === 'pattern' ? 'Pattern' : usage.type === 'theme' ? 'Theme area' : usage.type}{#if usage.draft || usage.published} · {usage.draft && usage.published ? 'Draft and live' : usage.published ? 'Live' : 'Draft'}{/if}</small></li>{/each}</ul>{:else}<p>Not used in saved content yet.</p>{/if}</div>
                    {/if}
                {:else}
                    <div class="media-placement-empty"><span aria-hidden="true">▧</span><h3>{standalone ? 'Media details' : 'Choose your '+(requestedKind === 'document' ? 'PDF' : requestedKind === 'video' ? 'video' : 'image')}</h3><p>Select an item to see its details and where it is used. Organize it into a collection whenever you need.</p></div>
                {/if}
            </aside>
            {/if}
        </div>
        {#if uploadDiscard}<div class="media-discard media-upload-discard" bind:this={uploadDiscardPanel} tabindex="-1" role="alertdialog" aria-modal="false" aria-describedby={instanceId+'-upload-discard-description'} aria-label={uploadDiscard.title} onkeydown={event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();keepUploadBatch();}}}><strong>{uploadDiscard.title}</strong><p id={instanceId+'-upload-discard-description'}>Saved files stay in your library. Any unfinished files will no longer be available to retry in this batch.</p><div><button type="button" class="media-outline-button" onclick={discardUploadBatch}>{uploadDiscard.label}</button><button type="button" class="media-text-button" onclick={keepUploadBatch}>Keep current batch</button></div></div>{/if}
        <div class="media-library-footer">
            <div>{#if archivedCandidate}<p class="media-archived-choice">This item is archived. Existing placements keep working. <button type="button" class="media-text-button" disabled={busy} onclick={restoreCandidate}>Restore to use</button></p>{/if}{#if multiple}<p class="media-selection-count" role="status">{selectedImages.length} of {selectionLimit} images selected{#if selectedImages.length} · <button type="button" class="media-text-button" disabled={busy} onclick={()=>{selectedImages=[];}}>Clear selection</button>{/if}</p>{/if}{#if error}<p class="media-inline-error" role="alert">{error}</p>{:else if savedNotice}<p class="media-saved-notice" role="status">{savedNotice}</p>{:else}<p>Media is shared with this site. Collections do not affect existing links.</p>{/if}</div>
            {#if !standalone}<div class="image-dialog-actions"><button type="button" class="button button-secondary" disabled={folderBusy || moving || applying} onclick={close}>{uploading ? 'Stop and close' : 'Cancel'}</button><button class="button button-primary" type="submit" disabled={busy || (!multiple && tab!=='library') || (multiple ? !selectedImages.length : !source) || (selected?.archived && !editing && initialImage?.src!==source)}>{multiple ? 'Add '+selectedImages.length+' '+(selectedImages.length === 1 ? 'image' : 'images') : selecting ? selectionLabel : editing ? 'Save '+insertLabel+' details' : 'Insert '+insertLabel}</button></div>{/if}
        </div>
    </form>
{/snippet}

{#if standalone}
    <div class="page-heading">
        <div><p class="eyebrow">Your site’s library</p><h1>Media<span class="heading-dot">.</span></h1><p class="muted">Images, PDF documents, and video links. Add once, reuse anywhere.</p></div>
        <div class="media-heading-actions"><button type="button" class="button button-secondary" disabled={busy} onclick={()=>showTab('video')}>Add video link</button><button type="button" class="button" disabled={busy} onclick={()=>showTab('upload')}>Upload files</button></div>
    </div>
    <section class="image-dialog media-library-dialog media-manager" class:media-upload-view={tab==='upload'} bind:this={dialog} aria-label="Site media library">{@render libraryContent()}</section>
{:else}
    <dialog class="image-dialog media-library-dialog" bind:this={dialog} aria-label={editing ? 'Media details and library' : 'Choose media'} oncancel={event=>{event.preventDefault();if(uploadDiscard)keepUploadBatch();else close();}}>{@render libraryContent()}</dialog>
{/if}

<style>
    .image-adjustment-preview { min-width: 0; margin-bottom: 14px; }
    .media-upload-discard { flex-shrink:0;max-height:34dvh;overflow:auto;margin:10px 16px; }
    .image-adjustment-preview :global(.content-image) { max-width: min(100%,var(--preview-max-width,100%)); margin-top: 0; margin-bottom: 0; }
    .image-adjustment-preview :global(.content-image figcaption) { margin-top: 7px; font-size: .65rem; line-height: 1.5; }
</style>
