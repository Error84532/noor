// Shared utilities
function formatNum(n){ return n.toLocaleString(); }
function animateCounter(el, start, end, duration=900){
  const range = end - start;
  let startTime = null;
  function step(ts){
    if(!startTime) startTime = ts;
    const progress = Math.min((ts-startTime)/duration,1);
    el.textContent = formatNum(Math.round(start + range*progress));
    if(progress<1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Device analyzer logic (used in analyzer.html)
const deviceDB = {
  'LED Bulb': 10,'Fridge':150,'Air Conditioner':1500,'Laptop':60,'Washing Machine':500,'LED TV':120,'Electric Kettle':2200
};
function calcConsumption(watts,hours){ return (watts*hours)/1000; } // kWh/day
function calcCO2(kwh){ return kwh * 0.42; } // kg CO2 per kWh approx

// Local storage helpers for community
function loadLeaders(){ return JSON.parse(localStorage.getItem('ce_leaders')||'[]'); }
function saveLeaders(data){ localStorage.setItem('ce_leaders', JSON.stringify(data)); }

// Setup timeline background particles (runs on index pages)
function mountParticles(){ /* intentionally minimal; pages can override */ }