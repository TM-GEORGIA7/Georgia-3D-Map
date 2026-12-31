"use strict";
const labels = {
  en: {
    title:"3D Buildings in Georgia", cities:["Batumi","Tbilisi","Kutaisi"],
    country:"All Georgia", height:"Model height", unit:"m",
    zoom:"Zoom in or pick a city to see 3D buildings.",
    tip:"Select a building to see its estimated height. Right-drag to rotate.",
    flat:"Switch to 3D to explore building heights.",
    loading:"Loading 3D buildings…", missing:"Height unavailable",
    error:"Map data unavailable. Check your connection and reload."
  },
  ka: {
    title:"საქართველოს 3D შენობები", cities:["ბათუმი","თბილისი","ქუთაისი"],
    country:"მთელი საქართველო", height:"მოდელის სიმაღლე", unit:"მ",
    zoom:"3D შენობების სანახავად გაადიდეთ რუკა ან აირჩიეთ ქალაქი.",
    tip:"სავარაუდო სიმაღლის სანახავად აირჩიეთ შენობა. რუკის მოსაბრუნებლად გადაადგილეთ მაუსი მარჯვენა ღილაკზე დაჭერით.",
    flat:"შენობების სიმაღლის სანახავად ჩართეთ 3D რეჟიმი.",
    loading:"იტვირთება 3D შენობები…", missing:"სიმაღლე უცნობია",
    error:"რუკის მონაცემები მიუწვდომელია. შეამოწმეთ კავშირი და განაახლეთ გვერდი."
  }
};
const cities = [[41.635,41.652],[44.8015,41.693],[42.705,42.271]];
const $ = selector => document.querySelector(selector);
const layer = "building-3d";
let map, popup, ready = false, tilted = true, lang = "en", failed = false;
try { if (localStorage.getItem("veo-map-lang")==="ka") lang="ka"; } catch {}
function hint(){
  const l=labels[lang];
  $("output").textContent=failed ? l.error : !ready ? l.loading :
    map.getZoom()<14 ? l.zoom : tilted ? l.tip : l.flat;
}
function button(action){
  const el=document.createElement("button");
  el.onclick=action;
  $("nav").append(el);
  return el;
}
function mode(enabled){
  tilted=enabled;
  popup?.remove();
  toggle.setAttribute("aria-pressed",String(enabled));
  if(ready) map.setLayoutProperty(layer,"visibility",enabled?"visible":"none");
  hint();
}
const cityButtons=cities.map(center=>button(()=>{
  mode(true);
  map.flyTo({center,zoom:16.4,pitch:58,bearing:-24,duration:1450});
}));
const country=button(()=>{
  mode(false);
  map.fitBounds([[39.95,41.02],[46.8,43.65]],{padding:32,pitch:0,bearing:0});
});
const toggle=button(()=>{
  mode(!tilted);
  map.easeTo({pitch:tilted?58:0,bearing:tilted?-24:0});
});
toggle.textContent="3D";
function translate(code){
  lang=code;
  const l=labels[lang];
  popup?.remove();
  document.documentElement.lang=code;
  document.title=$("h1").textContent=l.title;
  for(const id of Object.keys(labels)) $("#"+id).setAttribute("aria-pressed",String(id===code));
  cityButtons.forEach((el,i)=>el.textContent=l.cities[i]);
  country.textContent=l.country;
  $("#scale").textContent=l.height;
  $("#high").textContent="160+ "+l.unit;
  if(ready){
    const english=["coalesce",["get","name:en"],["get","name_en"],["get","name:latin"],""];
    const field=lang==="ka"?["coalesce",["get","name:ka"],["get","name_ka"],english]:english;
    for(const item of map.getStyle().layers){
      if(item.type==="symbol" && JSON.stringify(item.layout?.["text-field"]||"").includes("name"))
        map.setLayoutProperty(item.id,"text-field",field);
    }
  }
  hint();
}
for(const id of Object.keys(labels)) $("#"+id).onclick=()=>{
  translate(id);
  try { localStorage.setItem("veo-map-lang",id); } catch {}
};
translate(lang);
function start(){
  map=new maplibregl.Map({
    container:"map",style:"https://tiles.openfreemap.org/styles/liberty",
    center:cities[0],zoom:16.4,pitch:58,bearing:-24,maxPitch:75,hash:true
  });
  map.addControl(new maplibregl.NavigationControl({visualizePitch:true}));
  map.on("error",()=>{failed=true;hint()});
  map.on("load",()=>{
    ready=!!map.getLayer(layer);
    failed=!ready;
    if(!ready) return hint();
    map.setPaintProperty(layer,"fill-extrusion-color",
      ["interpolate",["linear"],["get","render_height"],0,"#f6f1df",25,"#97cec6",85,"#188d88",160,"#125374"]);
    mode(map.getPitch()>0);
    translate(lang);
    map.on("moveend",hint);
    map.on("click",layer,e=>{
      popup?.remove();
      const h=Number(e.features[0].properties.render_height), l=labels[lang];
      popup=new maplibregl.Popup().setLngLat(e.lngLat)
        .setText(h>0?l.height+" ≈ "+Math.round(h)+" "+l.unit:l.missing).addTo(map);
    });
  });
}
try { start(); } catch { failed=true; hint(); }
