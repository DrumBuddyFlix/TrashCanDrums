/* Gerenderte Bauteile und Texturen: in CSS als var(--name), in der 3D-Presse als TC_ART[name] */
window.TC_ART={
 "sign": "assets/sign.webp",
 "hat": "assets/hat.webp",
 "knob": "assets/knob.webp",
 "rivet": "assets/rivet.webp",
 "gauge": "assets/gauge.webp",
 "lamp0": "assets/lamp0.webp",
 "lamp1": "assets/lamp1.webp",
 "cap": "assets/cap.webp",
 "capd": "assets/capd.webp",
 "capy": "assets/capy.webp",
 "playoff": "assets/playoff.webp",
 "playon": "assets/playon.webp",
 "wheel": "assets/wheel.webp",
 "frame": "assets/frame.webp",
 "pcb": "assets/pcb.webp",
 "plate": "assets/plate.webp",
 "riff": "assets/riff.jpg"
};
for(const k in TC_ART){TC_ART[k]=new URL(TC_ART[k],document.baseURI).href;document.documentElement.style.setProperty('--'+k,'url("'+TC_ART[k]+'")');}
