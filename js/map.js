// ═══════════════════════════════════════════════
//  FOODLINK AI — MAP MODULE
//  Uses Leaflet + OpenStreetMap (FREE - No API Key)
//  Integrated with ML Hunger Predictions
// ═══════════════════════════════════════════════

let map = null;
let mapInitialized = false;
let mlPredictions = null;

// ════════════ CUSTOM ICONS ══════════════════════

// Critical hunger zone icon (red)
const criticalIcon = L.divIcon({
  className: 'custom-marker',
  html: '<div class="marker-dot critical"></div>',
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

// High need zone icon (orange)
const highIcon = L.divIcon({
  className: 'custom-marker',
  html: '<div class="marker-dot high"></div>',
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

// Medium need zone icon (amber)
const mediumIcon = L.divIcon({
  className: 'custom-marker',
  html: '<div class="marker-dot medium"></div>',
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

// Low need zone icon (green)
const lowIcon = L.divIcon({
  className: 'custom-marker',
  html: '<div class="marker-dot low"></div>',
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

// NGO icon (purple)
const ngoIcon = L.divIcon({
  className: 'custom-marker',
  html: '<div class="marker-icon ngo"><i class="fas fa-home"></i></div>',
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

// Restaurant icon (blue)
const restaurantIcon = L.divIcon({
  className: 'custom-marker',
  html: '<div class="marker-icon restaurant"><i class="fas fa-utensils"></i></div>',
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

// Food icon (green)
const foodIcon = L.divIcon({
  className: 'custom-marker',
  html: '<div class="marker-icon food"><i class="fas fa-drumstick-bite"></i></div>',
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

// Current location icon
const userIcon = L.divIcon({
  className: 'custom-marker',
  html: '<div class="marker-icon user"><i class="fas fa-user"></i></div>',
  iconSize: [32, 32],
  iconAnchor: [16, 32]
});

// ════════════ MAP INITIALIZATION ══════════════════════
function initMap() {
  if (mapInitialized) return;
  
  // Use ML predictions directly from data.js
  console.log('Loading ML predictions...');
  mlPredictions = (typeof ML_PREDICTIONS !== 'undefined') ? ML_PREDICTIONS : [];
  console.log('Loaded ' + mlPredictions.length + ' predictions');
  
  // Show India by default
  const indiaCenter = [22.5, 82.0];
  
  // Initialize Leaflet map
  map = L.map('map', {
    center: indiaCenter,
    zoom: 5,
    zoomControl: true
  });
  
  // Add OpenStreetMap tiles (FREE!)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap | Data: NITI Aayog MPI 2023, NFHS-5',
    maxZoom: 19
  }).addTo(map);
  
  // Add CSS
  addMarkerStyles();
  
  // Add markers
  addMLMarkers();
  addLocalMarkers();
  addHeatmapCircles();
  addFoodMarkers();
  addCanteenMarkers(); // Added this line
  
  // Update map stats
  updateMapStats();
  
  // Center map on Chennai initially
  map.setView([13.0827, 80.2707], 12); // Added this line
  
  mapInitialized = true;
}

// ════════════ ADD MARKER STYLES ══════════════════════
function addMarkerStyles() {
  // Only add once
  if (document.getElementById('map-marker-styles')) return;
  
  const style = document.createElement('style');
  style.id = 'map-marker-styles';
  style.textContent = `
    .custom-marker { background: transparent; border: none; }
    .marker-dot { width: 16px; height: 16px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.8); }
    .marker-dot.critical { background: #dc2626; box-shadow: 0 0 10px #dc2626; width: 20px; height: 20px; }
    .marker-dot.high { background: #f97316; }
    .marker-dot.medium { background: #f59e0b; }
    .marker-dot.low { background: #22c55e; }
    .marker-icon { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; color: white; border: 2px solid white; }
    .marker-icon.ngo { background: #a855f7; }
    .marker-icon.restaurant { background: #60a5fa; }
    .marker-icon.food { background: #f59e0b; }
    .marker-icon.user { background: #3ddc84; }
    .leaflet-popup-content-wrapper { background: #0e150e; border: 1px solid #1c2e1c; border-radius: 10px; color: #dff0df; }
    .leaflet-popup-tip { background: #0e150e; }
    .leaflet-popup-content { margin: 12px; font-family: 'DM Sans', sans-serif; }
    .popup-title { font-weight: 600; font-size: 13px; margin-bottom: 4px; }
    .popup-info { font-size: 11px; color: #5e8060; line-height: 1.5; }
    .popup-badge { display: inline-block; padding: 2px 8px; border-radius: 99px; font-size: 10px; font-weight: 600; margin-top: 6px; }
    .popup-badge.critical { background: rgba(220,38,38,0.2); color: #dc2626; }
    .popup-badge.high { background: rgba(249,115,22,0.2); color: #f97316; }
    .popup-badge.medium { background: rgba(245,158,11,0.2); color: #f59e0b; }
    .popup-badge.low { background: rgba(34,197,94,0.2); color: #22c55e; }
  `;
  document.head.appendChild(style);
}

// ════════════ ADD ML MARKERS ══════════════════════
function addMLMarkers() {
  if (!mlPredictions || mlPredictions.length === 0) return;
  
  mlPredictions.forEach(function(pred) {
    let icon;
    let levelClass;
    
    switch(pred.level) {
      case 'Critical':
        icon = criticalIcon;
        levelClass = 'critical';
        break;
      case 'High':
        icon = highIcon;
        levelClass = 'high';
        break;
      case 'Medium':
        icon = mediumIcon;
        levelClass = 'medium';
        break;
      default:
        icon = lowIcon;
        levelClass = 'low';
    }
    
    const marker = L.marker([pred.lat, pred.lng], { icon: icon }).addTo(map);
    
    const popupContent = '<div class="popup-title">' + pred.district + '</div>' +
      '<div class="popup-info">' + pred.state + '<br>Hunger Score: ' + pred.hunger_score + '%<br>Population: ' + (pred.population/1000000).toFixed(1) + 'M</div>' +
      '<div class="popup-badge ' + levelClass + '">' + pred.level + ' Need</div>';
    
    marker.bindPopup(popupContent);
  });
}

// ════════════ ADD LOCAL MARKERS (Live from Supabase) ══════════════════════
async function addLocalMarkers() {
  const mapData = window.DATA || {};
  
  // 1. Fetch live NGOs
  try {
    const res = await fetch('/api/ngos');
    const ngos = await res.json();
    ngos.forEach(function(ngo) {
      const marker = L.marker([ngo.lat, ngo.lng], { icon: ngoIcon }).addTo(map);
      marker.bindPopup(`<div class="popup-title">🏠 ${ngo.name}</div><div class="popup-info">Capacity: ${ngo.capacity}<br>Rating: ${ngo.rating}</div>`);
    });
  } catch (err) {
    console.warn('Could not load live NGOs, falling back to static data');
    if (mapData.ngoLocations) {
      mapData.ngoLocations.forEach(function(ngo) {
        var marker = L.marker([ngo.lat, ngo.lng], { icon: ngoIcon }).addTo(map);
        marker.bindPopup('<div class="popup-title">🏠 ' + ngo.name + '</div><div class="popup-info">Capacity: ' + ngo.cap + '<br>Rating: ' + ngo.trust + '</div>');
      });
    }
  }
  
  // 2. Fetch live Restaurants/Donors (Profiles)
  // We don't have a specific GET /api/restaurants, but we can assume some default or fetch all profiles if admin
  // For now, keep static or fetch from foods source
  if (mapData.restaurantLocations) {
    mapData.restaurantLocations.forEach(function(rest) {
      var marker = L.marker([rest.lat, rest.lng], { icon: restaurantIcon }).addTo(map);
      marker.bindPopup('<div class="popup-title">🍽️ ' + rest.name + '</div><div class="popup-info">Food donor</div>');
    });
  }
  
  // User location
  var marker = L.marker([13.0650, 80.2550], { icon: userIcon }).addTo(map);
  marker.bindPopup('<div class="popup-title">📍 Your Location</div><div class="popup-info">Chennai, Tamil Nadu</div>');
}

// ════════════ ADD FOOD MARKERS ══════════════════════
async function addFoodMarkers() {
  try {
    const res = await fetch('/api/foods');
    const foods = await res.json();
    
    foods.forEach(function(food) {
      if (food.lat && food.lng) {
        const statusColors = { available: '#3ddc84', urgent: '#f87171', claimed: '#60a5fa' };
        const foodMarker = L.divIcon({
          className: 'custom-marker',
          html: '<div class="marker-dot" style="background:' + (statusColors[food.status] || '#3ddc84') + '; width:14px; height:14px; border: 2px solid white; border-radius:50%;"></div>',
          iconSize: [18, 18],
          iconAnchor: [9, 9]
        });
        
        var marker = L.marker([food.lat, food.lng], { icon: foodMarker }).addTo(map);
        marker.bindPopup(
          '<div class="popup-title">' + food.emoji + ' ' + food.name + '</div>' +
          '<div class="popup-info">' + food.qty + ' • ' + food.type + '<br>' + food.addr + '</div>' +
          '<div class="popup-badge ' + food.status + '">' + food.status.charAt(0).toUpperCase() + food.status.slice(1) + '</div>'
        );
      }
    });
  } catch (e) {
    console.log('Could not load food markers');
  }
}

// ════════════ ADD CANTEEN MARKERS (Schools & Orphanages) ══════════════════════
async function addCanteenMarkers() {
  try {
    // Add School Markers
    const schools = [
      { name: "Loyola College", lat: 13.0623, lng: 80.2351, type: 'College' },
      { name: "Anna University", lat: 13.0130, lng: 80.2354, type: 'University' },
      { name: "Don Bosco School", lat: 13.0700, lng: 80.2400, type: 'School' }
    ];
    
    schools.forEach(s => {
      L.marker([s.lat, s.lng], { 
        icon: L.divIcon({ 
          className: 'marker-school', 
          html: `<div style="background:#3b82f6; color:white; width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 0 10px rgba(59,130,246,0.5);"><i class="fas fa-university" style="font-size:14px;"></i></div>`, 
          iconSize: [30, 30] 
        }) 
      })
      .addTo(map)
      .bindPopup(`<strong>${s.name}</strong><br>${s.type}<br><span style="color:#3b82f6; font-size:11px;">Active Food Rescue Partner</span>`);
    });

    // Add Orphanage/Anganwadi Markers
    const res = await fetch('/api/canteen/receivers');
    const receivers = await res.json();
    
    receivers.forEach(r => {
      L.marker([r.lat, r.lng], { 
        icon: L.divIcon({ 
          className: 'marker-receiver', 
          html: `<div style="background:#f59e0b; color:white; width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 0 10px rgba(245,158,11,0.5);"><i class="fas ${r.type === 'Orphanage' ? 'fa-home' : 'fa-child'}" style="font-size:14px;"></i></div>`, 
          iconSize: [30, 30] 
        }) 
      })
      .addTo(map)
      .bindPopup(`<strong>${r.name}</strong><br>${r.type}<br><span style="color:#f59e0b; font-size:11px;">Priority Receiver</span>`);
    });
  } catch (err) {
    console.error('Error adding canteen markers:', err);
  }
}

// ════════════ ADD HEATMAP CIRCLES ══════════════════════
function addHeatmapCircles() {
  if (!mlPredictions) return;
  
  mlPredictions.forEach(function(pred) {
    var color;
    var fillOpacity;
    
    switch(pred.level) {
      case 'Critical':
        color = '#dc2626';
        fillOpacity = 0.15;
        break;
      case 'High':
        color = '#f97316';
        fillOpacity = 0.1;
        break;
      case 'Medium':
        color = '#f59e0b';
        fillOpacity = 0.08;
        break;
      default:
        color = '#22c55e';
        fillOpacity = 0.05;
    }
    
    var radius = 10000 + (pred.hunger_score * 300);
    
    L.circle([pred.lat, pred.lng], {
      radius: radius,
      color: color,
      fillColor: color,
      fillOpacity: fillOpacity,
      weight: 1
    }).addTo(map);
  });
}

// ════════════ UPDATE MAP STATS ══════════════════════
function updateMapStats() {
  if (!mlPredictions) return;
  
  const criticalCount = mlPredictions.filter(p => p.level === 'Critical').length;
  const highCount = mlPredictions.filter(p => p.level === 'High').length;
  const totalZones = mlPredictions.length;
  
  const statEls = document.querySelectorAll('.map-stat-val');
  if (statEls[0]) statEls[0].textContent = totalZones;
  
  // Update map stats labels
  const statLblEls = document.querySelectorAll('.map-stat-lbl');
  if (statLblEls[0]) statLblEls[0].textContent = 'Total Zones';
}

// ════════════ TRIGGER MAP INIT ══════════════════════
function triggerMapInit() {
  setTimeout(function() {
    if (!mapInitialized) {
      initMap();
    }
    setTimeout(function() {
      if (map) {
        map.invalidateSize();
      }
    }, 200);
  }, 100);
}

// Map controls
function resetMapView() {
  if (map) {
    map.setView([22.5, 82.0], 5);
  }
}

function showIndiaView() {
  if (map) {
    map.setView([22.5, 82.0], 5);
  }
}

function showChennaiView() {
  if (map) {
    map.setView([13.0827, 80.2707], 13);
  }
}
