"use strict";
const cities = {
  "Батуми": [41.635, 41.652],
  "Тбилиси": [44.8015, 41.693],
  "Кутаиси": [42.705, 42.271]
};
const info = document.querySelector("#status");
const nav = document.querySelector("#cities");
const layer = "building-3d";
let tilted = true;
if (!window.maplibregl) info.textContent = "Не удалось загрузить MapLibre. Проверьте подключение.";
const map = new maplibregl.Map({
  container: "map", style: "https://tiles.openfreemap.org/styles/liberty",
  center: cities["Батуми"], zoom: 16, pitch: 56, bearing: -24,
  maxPitch: 75, hash: true
});
map.addControl(new maplibregl.NavigationControl({visualizePitch:true}));
function button(label, action) {
  const el = document.createElement("button");
  el.textContent = label;
  el.onclick = action;
  nav.append(el);
  return el;
}
function hint() {
  info.textContent = map.getZoom() < 14 ? "Приблизьте карту или выберите город, чтобы увидеть здания." :
    tilted ? "Нажмите на здание для оценки высоты. Вращайте карту правой кнопкой мыши." : "Включите 3D для просмотра высоты зданий.";
}
function mode(enabled) {
  tilted = enabled;
  toggle.setAttribute("aria-pressed", String(enabled));
  if (map.getLayer(layer)) map.setLayoutProperty(layer,"visibility",enabled ? "visible":"none");
}
map.on("error", () => {info.textContent = "Часть карты не загрузилась. Проверьте соединение."});
map.on("load", () => {
  if (!map.getLayer(layer)) {
    info.textContent = "Слой зданий недоступен.";
    return;
  }
  map.setPaintProperty(layer,"fill-extrusion-color",
    ["interpolate",["linear"],["get","render_height"],0,"#f6f1df",25,"#97cec6",85,"#188d88",160,"#125374"]);
  mode(map.getPitch()>0);
  hint();
  map.on("moveend",hint);
  map.on("click",layer,e=>{
    const h = Number(e.features[0].properties.render_height);
    new maplibregl.Popup().setLngLat(e.lngLat)
      .setText(h>0 ? "Высота модели ≈ "+Math.round(h)+" м" : "Высота неизвестна").addTo(map);
  });
});
for (const [name,center] of Object.entries(cities)) {
  button(name,()=>{mode(true); map.flyTo({center,zoom:16,pitch:56,bearing:-24,duration:1500})});
}
button("Вся Грузия",()=>{
  mode(false);
  map.fitBounds([[39.95,41.02],[46.8,43.65]],{padding:{top:240,left:20,right:20,bottom:40},pitch:0,bearing:0});
});
const toggle = button("3D",()=>{
  mode(!tilted);
  map.easeTo({pitch:tilted?56:0, bearing:tilted?-24:0});
});
