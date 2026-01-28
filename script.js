// Inisialisasi Peta
const map = L.map('map').setView([-3.80044, 102.26554], 14);

// 1. Basemaps
const basemapOSM = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(map);

const osmHOT = L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap HOT'
});

const baseMapGoogle = L.tileLayer('https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
    attribution: 'Google Maps'
});

// 2. Fitur Tambahan
// Fullscreen
map.addControl(new L.Control.Fullscreen());

// Home Button (Membutuhkan Font Awesome di HTML)
const homeCoords = { lat: -3.80044, lng: 102.26554, zoom: 14 };
L.easyButton('fa-solid fa-home', function(btn, map){
    map.setView([homeCoords.lat, homeCoords.lng], homeCoords.zoom);
}, 'Zoom To Home').addTo(map);

// My Location
L.control.locate().addTo(map);

// 3. Memuat Data GeoJSON
// PENTING: Pastikan nama file di folder asset SAMA PERSIS (huruf besar/kecil)
// GitHub membedakan "Jalan.geojson" dan "jalan.geojson".

// Layer Jalan
const jalanLayer = L.geoJSON(null, {
    style: {
        color: "red",
        weight: 3,
        opacity: 0.8
    },
    onEachFeature: function(feature, layer) {
        let nama = feature.properties.name || "Jalan Tanpa Nama";
        let tipe = feature.properties.highway || "-";
        layer.bindPopup(`<b>Nama:</b> ${nama}<br><b>Tipe:</b> ${tipe}`);
    }
});

$.getJSON("asset/Jalan.geojson", function(data) {
    jalanLayer.addData(data);
    jalanLayer.addTo(map); // Default tampil
}).fail(function() {
    console.log("Error: File Jalan.geojson tidak ditemukan atau nama salah.");
});

// Layer Persil
const persilLayer = L.geoJSON(null, {
    style: {
        fillColor: "yellow",
        fillOpacity: 0.4,
        color: "black",
        weight: 1
    },
    onEachFeature: function(feature, layer) {
        let bangunan = feature.properties.name || "Bangunan";
        let jenis = feature.properties.building || "Area";
        layer.bindPopup(`<b>Info:</b> ${bangunan}<br><b>Jenis:</b> ${jenis}`);
    }
});

$.getJSON("asset/Persil.geojson", function(data) {
    persilLayer.addData(data);
    persilLayer.addTo(map); // Default tampil
}).fail(function() {
    console.log("Error: File Persil.geojson tidak ditemukan atau nama salah.");
});

// 4. Layer Control
const baseMaps = {
    "OpenStreetMap": basemapOSM,
    "OSM HOT": osmHOT,
    "Google Satellite": baseMapGoogle
};

const overlayMaps = {
    "Jaringan Jalan": jalanLayer,
    "Persil Tanah": persilLayer
};

L.control.layers(baseMaps, overlayMaps, {collapsed: false}).addTo(map);

// 5. Legenda
const legend = L.control({ position: "bottomright" });

legend.onAdd = function(map) {
    const div = L.DomUtil.create("div", "legend");
    div.innerHTML = `
        <h4>Legenda</h4>
        <div>
            <i style="background: red; height: 3px; margin-top: 8px;"></i> Jalan Utama
        </div>
        <div style="clear: both;"></div>
        <div>
            <i style="background: yellow; border: 1px solid black; opacity: 0.4;"></i> Persil/Bangunan
        </div>
    `;
    return div;
};

legend.addTo(map);