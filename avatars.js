// Original cartoon golfer avatars, drawn as SVG. Each one is a mix of parts below.
(function(){
  const skin={l:'#f6d3b3',m:'#d9a37a',d:'#8d5a3b',r:'#f2b8a0'};
  function hat(t,c,c2){
    switch(t){
      case 'cap': return `<path d="M24 44c0-16 11-24 26-24s26 8 26 24z" fill="${c}"/><path d="M22 44h52c6 0 10 3 12 6H22z" fill="${c2}"/><circle cx="50" cy="21" r="3" fill="${c2}"/>`;
      case 'flat': return `<path d="M22 42c2-13 14-19 30-19 15 0 25 6 27 15l8 4c1 2-1 4-4 4H22z" fill="${c}"/><path d="M26 38c10-4 30-5 50-1" stroke="${c2}" stroke-width="2" fill="none" opacity=".5"/>`;
      case 'tam': return `<ellipse cx="50" cy="34" rx="31" ry="13" fill="${c}"/><path d="M24 34h52" stroke="${c2}" stroke-width="4"/><path d="M30 28l40 0M34 22l32 12M66 22L34 34" stroke="${c2}" stroke-width="1.5" opacity=".5"/><circle cx="50" cy="19" r="7" fill="${c2}"/>`;
      case 'visor': return `<path d="M25 33h50v6H25z" fill="${c}"/><path d="M50 39h36c-2 4-8 6-14 6H50z" fill="${c}"/><path d="M28 30c4-7 12-11 22-11s18 4 22 11" stroke="#5b3a22" stroke-width="7" fill="none"/>`;
      case 'bucket': return `<path d="M30 40l4-18h32l4 18z" fill="${c}"/><ellipse cx="50" cy="41" rx="30" ry="6" fill="${c2}"/>`;
      case 'bald': return `<path d="M27 42c0-14 10-22 23-22s23 8 23 22" fill="none"/><path d="M26 46c-3-2-4 6 0 6M74 46c3-2 4 6 0 6" stroke="#ccc" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      default: return '';
    }
  }
  function face(o){
    const s=skin[o.skin]||skin.l;
    let f=`<ellipse cx="50" cy="56" rx="23" ry="25" fill="${s}"/><ellipse cx="27" cy="57" rx="4" ry="6" fill="${s}"/><ellipse cx="73" cy="57" rx="4" ry="6" fill="${s}"/>`;
    if(o.cheeks)f+=`<circle cx="36" cy="64" r="5" fill="#ff7a7a" opacity=".45"/><circle cx="64" cy="64" r="5" fill="#ff7a7a" opacity=".45"/>`;
    if(o.eyes==='shades')f+=`<rect x="31" y="49" width="16" height="10" rx="4" fill="#111"/><rect x="53" y="49" width="16" height="10" rx="4" fill="#111"/><path d="M47 53h6" stroke="#111" stroke-width="2"/><path d="M34 51l5 0" stroke="#fff" stroke-width="1.5" opacity=".6"/>`;
    else if(o.eyes==='wink')f+=`<circle cx="41" cy="54" r="3.2" fill="#222"/><path d="M55 54q4 -3 8 0" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    else if(o.eyes==='dizzy')f+=`<path d="M37 51l7 7M44 51l-7 7M56 51l7 7M63 51l-7 7" stroke="#222" stroke-width="2.4" stroke-linecap="round"/>`;
    else if(o.eyes==='specs')f+=`<circle cx="41" cy="54" r="7" fill="#fff8" stroke="#333" stroke-width="2"/><circle cx="59" cy="54" r="7" fill="#fff8" stroke="#333" stroke-width="2"/><path d="M48 54h4" stroke="#333" stroke-width="2"/><circle cx="41" cy="55" r="2.5" fill="#222"/><circle cx="59" cy="55" r="2.5" fill="#222"/>`;
    else f+=`<circle cx="41" cy="54" r="3.2" fill="#222"/><circle cx="59" cy="54" r="3.2" fill="#222"/>`;
    if(o.brows)f+=`<path d="M35 45q6 -4 12 0M53 45q6 -4 12 0" stroke="${o.hair||'#333'}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    f+=`<path d="M48 58q2 6 4 0" stroke="#0003" stroke-width="2" fill="none"/>`;
    if(o.mouth==='o')f+=`<ellipse cx="50" cy="70" rx="4" ry="5" fill="#5a1d1d"/>`;
    else if(o.mouth==='teeth')f+=`<path d="M40 66q10 10 20 0z" fill="#5a1d1d"/><path d="M42 66h16v3H42z" fill="#fff"/>`;
    else if(o.mouth==='smirk')f+=`<path d="M43 69q7 4 13 -3" stroke="#5a1d1d" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    else f+=`<path d="M40 66q10 10 20 0" stroke="#5a1d1d" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    if(o.tache==='walrus')f+=`<path d="M36 66c4-6 10-6 14-3 4-3 10-3 14 3-4 4-10 2-14 0-4 2-10 4-14 0z" fill="${o.hair}"/>`;
    if(o.tache==='curly')f+=`<path d="M50 64c-5-3-12-2-15 3 2-6 9-8 15-5 6-3 13-1 15 5-3-5-10-6-15-3z" fill="${o.hair}"/><circle cx="34" cy="66" r="2" fill="${o.hair}"/><circle cx="66" cy="66" r="2" fill="${o.hair}"/>`;
    if(o.beard)f+=`<path d="M28 58c0 18 10 27 22 27s22-9 22-27c-4 8-8 12-12 12-3 4-17 4-20 0-4 0-8-4-12-12z" fill="${o.hair}"/>`;
    if(o.hairSide)f+=`<path d="M27 47c-2 5-2 9 0 13M73 47c2 5 2 9 0 13" stroke="${o.hair}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    if(o.mullet)f+=`<path d="M27 50c-4 14-2 26 6 30" stroke="${o.hair}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M73 50c4 14 2 26-6 30" stroke="${o.hair}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
    return f;
  }
  function body(o){
    const c=o.shirt;
    let b=`<path d="M14 100c2-16 16-22 36-22s34 6 36 22z" fill="${c}"/>`;
    if(o.argyle)b+=`<path d="M30 86l6 7-6 7-6-7zM50 84l6 7-6 7-6-7zM70 86l6 7-6 7-6-7z" fill="${o.argyle}"/>`;
    b+=`<path d="M40 79l10 9 10-9" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`;
    if(o.bow)b+=`<path d="M42 86l8 4-8 4zM58 86l-8 4 8 4z" fill="${o.bow}"/><circle cx="50" cy="90" r="2.4" fill="${o.bow}"/>`;
    return b;
  }
  function draw(o){
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${o.bg}"/>${o.prop==='club'?'<path d="M84 18l-14 70" stroke="#ccc" stroke-width="3"/><path d="M84 18l8-3 2 5-9 2z" fill="#888"/>':''}${body(o)}${face(o)}${hat(o.hat,o.hatC,o.hatC2)}${o.prop==='tee'?'<path d="M47 84l3 10 3-10z" fill="#ffb81c"/>':''}${o.prop==='pint'?'<g transform="translate(70 66) rotate(8)"><path d="M0 0h16l-2 24H2z" fill="#ffb81c"/><path d="M-1-4c3-4 7-4 9-1 3-3 8-2 9 1v4H-1z" fill="#fff8e1"/></g>':''}</svg>`;
  }
  const PRESETS=[
    {id:'mulligan',name:'Mulligan Mick',bg:'#7cc6ff',skin:'r',hat:'tam',hatC:'#d6283a',hatC2:'#1d3f8a',hair:'#c85a1e',tache:'walrus',cheeks:1,shirt:'#ffd34d',argyle:'#d6283a',mouth:'grin'},
    {id:'shanks',name:'Sir Shanksalot',bg:'#ffb81c',skin:'l',hat:'flat',hatC:'#6b5a45',hatC2:'#fff',hair:'#ddd',tache:'curly',eyes:'specs',shirt:'#2f6f4f',argyle:'#ffd34d',bow:'#d6283a',mouth:'smirk'},
    {id:'bogey',name:'Bogey Bill',bg:'#ff9ecb',skin:'m',hat:'bald',hair:'#3a2a1a',hairSide:1,beard:1,eyes:'dizzy',shirt:'#7a4cc2',argyle:'#ffb81c',mouth:'o'},
    {id:'birdie',name:'Birdie Bev',bg:'#6ee7a0',skin:'l',hat:'visor',hatC:'#ffffff',hair:'#5b3a22',mullet:1,eyes:'wink',cheeks:1,shirt:'#ff6fa8',mouth:'teeth',prop:'club'},
    {id:'divot',name:'The Divot',bg:'#c9b6ff',skin:'d',hat:'cap',hatC:'#0a3324',hatC2:'#ffb81c',hair:'#1a1a1a',eyes:'shades',shirt:'#ffb81c',argyle:'#0a3324',mouth:'teeth'},
    {id:'slice',name:'Slice',bg:'#ffd166',skin:'m',hat:'bucket',hatC:'#f4f7f2',hatC2:'#e8e2d0',hair:'#222',tache:'walrus',brows:1,shirt:'#3a8fd6',mouth:'grin',prop:'pint'},
    {id:'sandy',name:'Sand Trap Sandy',bg:'#ffcf9e',skin:'r',hat:'tam',hatC:'#1f7a55',hatC2:'#ffffff',hair:'#e0b04f',mullet:1,cheeks:1,eyes:'wink',shirt:'#e85d3a',argyle:'#fff',mouth:'smirk'},
    {id:'teetotal',name:'Tee-Total Tony',bg:'#9be7ff',skin:'l',hat:'cap',hatC:'#ff5a3c',hatC2:'#fff',hair:'#7a4a22',beard:1,eyes:'specs',brows:1,shirt:'#ffffff',argyle:'#ff5a3c',mouth:'o',prop:'tee'}
  ];
  window.AVATARS=PRESETS.map(p=>({id:p.id,name:p.name,svg:draw(p)}));
})();
