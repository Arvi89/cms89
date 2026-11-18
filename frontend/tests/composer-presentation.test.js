import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Window} from 'happy-dom';

function presentation(t,width,editing) {
    const window=new Window({width,height:900});
    t.after(()=>window.close());
    const styles=editing
        ? ['frontend/editor/styles/document.css','frontend/editor/styles/composer.css']
        : ['public/foundation.css','public/site.css','frontend/editor/styles/document.css',...JSON.parse(readFileSync(new URL('../../themes/editorial/theme.json',import.meta.url),'utf8')).styles.map(path=>'themes/editorial/'+path)];
    window.document.head.innerHTML=styles.map(path=>'<style>'+readFileSync(new URL('../../'+path,import.meta.url),'utf8')+'</style>').join('');
    window.document.body.className='theme-editorial editorial-site';
    const grid=layout=>'<div class="composer-columns" data-layout="'+layout+'">'+(editing?'<div class="composer-columns-content">':'')+
        '<div class="composer-column">News</div><div class="composer-column">Links</div>'+(layout==='three'?'<div class="composer-column">Agenda</div>':'')+(editing?'</div>':'')+'</div>';
    window.document.body.innerHTML='<div class="'+(editing?'ProseMirror writing-document':'rich-document')+'">'+['two','three','left-wide','right-wide'].map(grid).join('')+'</div>';
    return layout=>window.getComputedStyle(window.document.querySelector('[data-layout="'+layout+'"]'+(editing?' > .composer-columns-content':'')));
}
const columns=style=>Number(style.gridTemplateColumns.match(/^repeat\(([0-9]+)/)?.[1])||(style.gridTemplateColumns.match(/minmax\([^)]+\)|[0-9.]+(?:px|fr|%)/g)||[]).length;
for(const editing of [false,true]) {
    test((editing?'editor':'published')+' composer keeps equal and weighted columns on wide screens',t=>{
        const style=presentation(t,1200,editing);
        assert.equal(columns(style('two')),2);
        assert.equal(columns(style('three')),3);
        assert.equal(columns(style('left-wide')),2);
        assert.equal(columns(style('right-wide')),2);
    });
    test((editing?'editor':'published')+' composer stacks every column layout on phones',t=>{
        const style=presentation(t,390,editing);
        for(const layout of ['two','three','left-wide','right-wide'])assert.equal(columns(style(layout)),1,layout);
    });
}
