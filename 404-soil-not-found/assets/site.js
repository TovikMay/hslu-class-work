(function(){
var d=document,root=d.documentElement;
function setLang(l){root.setAttribute('data-lang',l);root.lang=l;try{localStorage.setItem('soil404-lang',l)}catch(e){}}
d.querySelectorAll('[data-setlang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.getAttribute('data-setlang'))})});
var menu=d.querySelector('.menu'),links=d.getElementById('links');
if(menu){menu.addEventListener('click',function(){var o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)})}
// tabs
var tabs=d.querySelectorAll('[role=tab]');
tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);d.getElementById(x.getAttribute('aria-controls')).hidden=!on})})});
// map
var SPOTS=[
 {id:'seetalplatz',x:480,y:278,c:'red',en:'Seetalplatz · flood',de:'Seetalplatz · Hochwasser',href:'missing.html#seetalplatz'},
 {id:'emmen',x:503,y:239,c:'red',en:'Emmen Center · runoff',de:'Emmen Center · Abfluss',href:'missing.html#emmen-center'},
 {id:'bahnhof',x:625,y:411,c:'red',en:'Bahnhof Luzern · heat',de:'Bahnhof Luzern · Hitze',href:'missing.html#bahnhof-luzern'},
 {id:'karli',x:556,y:378,c:'green',en:'St. Karli gardens',de:'Gärten St. Karli',href:'repair.html#st-karli'},
 {id:'ruopi',x:411,y:349,c:'green',en:'Ruopigenmoos gardens',de:'Gärten Ruopigenmoos',href:'repair.html#ruopigenmoos',below:true},
 {id:'rueti',x:747,y:259,c:'green',en:'Rütihof gardens',de:'Gärten Rütihof',href:'repair.html#ruetihof',end:true}];
var COL={red:'#D93A40',green:'#1F8A44'};
d.querySelectorAll('.map').forEach(function(box){
 var holder=box.querySelector('.map-svg'),mode=box.getAttribute('data-map');
 fetch('assets/map.svg').then(function(r){return r.text()}).then(function(txt){
  holder.innerHTML=txt;var svg=holder.querySelector('svg'),NS='http://www.w3.org/2000/svg';
  svg.setAttribute('role','img');svg.setAttribute('aria-label','Map of Lucerne and Emmenbrücke');
  if(mode==='home'){svg.setAttribute('preserveAspectRatio','none')}
  function fit(){var w=box.clientWidth,h=box.clientHeight;
   if(mode==='home'){var B=[335,210,815,445],card=d.querySelector('.home-card'),R;
    if(w<861){var ch=card?card.offsetHeight+32:300;R=[12,56,w-12,Math.max(160,h-ch-8)]}
    else{var cr=card?card.getBoundingClientRect().right+24:500;R=[cr,40,w-32,h-40]}
    var sc=Math.min((R[2]-R[0])/(B[2]-B[0]),(R[3]-R[1])/(B[3]-B[1]),1.5);
    var vx=(B[0]+B[2])/2-((R[0]+R[2])/2)/sc,vy=(B[1]+B[3])/2-((R[1]+R[3])/2)/sc;
    svg.setAttribute('viewBox',vx+' '+vy+' '+(w/sc)+' '+(h/sc))}
   else{svg.setAttribute('viewBox',w<640?'285 190 575 310':'200 120 640 360')}}
  function fs(){var vb=svg.viewBox.baseVal,k=box.clientWidth/vb.width;svg.querySelectorAll('.spot text').forEach(function(t){t.style.fontSize=Math.max(13,12/k)+'px'})}
  fit();addEventListener('resize',function(){fit();fs()});
  SPOTS.forEach(function(s){
   var a=d.createElementNS(NS,'a');a.setAttribute('href',s.href);a.setAttribute('class','spot');
   var lbl=root.getAttribute('data-lang')==='de'?s.de:s.en;a.setAttribute('aria-label',lbl);
   var c=COL[s.c];
   a.innerHTML='<circle class="ring" cx="'+s.x+'" cy="'+s.y+'" r="14" fill="none" stroke="'+c+'" stroke-width="3"/>'+
    '<circle cx="'+s.x+'" cy="'+s.y+'" r="16" fill="#fff" fill-opacity=".001"/>'+
    '<circle class="core" cx="'+s.x+'" cy="'+s.y+'" r="7" fill="'+c+'" stroke="#fff" stroke-width="2"/>'+
    '<text x="'+(s.below?s.x:s.end?s.x-14:s.x+14)+'" y="'+(s.below?s.y+28:s.y+4)+'" text-anchor="'+(s.below?'middle':s.end?'end':'start')+'" fill="'+c+'"><tspan class="en">'+s.en+'</tspan><tspan class="de">'+s.de+'</tspan></text>';
   svg.appendChild(a);
  });
  fs();
 }).catch(function(){holder.innerHTML='<p style="padding:20px">Map could not load.</p>'});
});
// kiosk mode: ?kiosk → return to start after 60 s idle
var q=location.search;if(/[?&]kiosk/.test(q)){try{sessionStorage.setItem('soil404-kiosk','1')}catch(e){}}
var kiosk=false;try{kiosk=sessionStorage.getItem('soil404-kiosk')==='1'}catch(e){}
if(kiosk&&!/index\.html$|\/$/.test(location.pathname)){var t;function r(){clearTimeout(t);t=setTimeout(function(){location.href='index.html'},60000)}
 ['pointerdown','keydown','scroll','touchstart'].forEach(function(e){addEventListener(e,r,{passive:true})});r()}
})();
