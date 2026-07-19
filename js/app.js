/* ═══════════════════════════════════════════════════════════════════════
   APP.JS — Complete interactive layer
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
"use strict";

/* ───────────────────────────────────────────────────────────────────────
   SERVICE CONFIG
   ─────────────────────────────────────────────────────────────────────── */
var SERVICES = [
  { id: "webentwicklung", icon: "🌐", isNew: false,
    name: { de: "Webentwicklung", en: "Web Development" },
    summary: { de: "Moderne, performante Webanwendungen mit flüssigen Interaktionen und pixel-perfektem Design.", en: "Modern, performant web applications with fluid interactions and pixel-perfect design." },
    detail: { de: "Wir entwickeln Webanwendungen, die begeistern. Von responsiven Landingpages bis zu komplexen SPAs — performant, zugänglich und zukunftssicher.", en: "We build web applications that delight. From responsive landing pages to complex SPAs — performant, accessible, and future-proof." },
    features: { de: ["Progressive Web Apps","Performance-Optimierung","Barrierefreie Oberflächen","SEO & Core Web Vitals"], en: ["Progressive Web Apps","Performance Optimization","Accessible Interfaces","SEO & Core Web Vitals"] },
    ctaHref: "https://digi-line.de/webentwicklung", ctaText: { de: "Jetzt starten", en: "Get started" } },
  { id: "app-entwicklung", icon: "📱", isNew: false,
    name: { de: "App-Entwicklung", en: "App Development" },
    summary: { de: "Native und Cross-Platform Apps mit flüssigen Gesten und lebendiger Benutzeroberfläche.", en: "Native and cross-platform apps with fluid gestures and a living interface." },
    detail: { de: "Mobilität bedeutet Bewegung — Ihre App sollte sich genauso anfühlen. Wir entwickeln für iOS, Android und das Web.", en: "Mobility means motion — your app should feel the same. We develop for iOS, Android, and the web." },
    features: { de: ["iOS & Android nativ","React Native / Flutter","Gestenbasierte UIs","Offline-First Architektur"], en: ["iOS & Android native","React Native / Flutter","Gesture-based UIs","Offline-First Architecture"] },
    ctaHref: "https://digi-line.de/app-entwicklung", ctaText: { de: "Projekt starten", en: "Start project" } },
  { id: "cloud-loesungen", icon: "☁️", isNew: false,
    name: { de: "Cloud-Lösungen", en: "Cloud Solutions" },
    summary: { de: "Skalierbare Infrastruktur, die mit Ihrem Unternehmen wächst — sicher und effizient.", en: "Scalable infrastructure that grows with your business — secure and efficient." },
    detail: { de: "Die Cloud ist das Fundament Ihrer digitalen Zukunft. Wir entwerfen Architekturen, die elastisch reagieren und automatisch skalieren.", en: "The cloud is the foundation of your digital future. We design architectures that respond elastically and scale automatically." },
    features: { de: ["AWS / Azure / GCP","Infrastructure as Code","CI/CD Pipelines","Kostenoptimierung"], en: ["AWS / Azure / GCP","Infrastructure as Code","CI/CD Pipelines","Cost Optimization"] },
    ctaHref: "https://digi-line.de/cloud", ctaText: { de: "Mehr erfahren", en: "Learn more" } },
  { id: "ki-integration", icon: "🧠", isNew:true,
    name: { de: "KI-Integration", en: "AI Integration" },
    summary: { de: "Intelligente Automatisierung und KI-gestützte Prozesse. Neu!", en: "Intelligent automation and AI-driven processes. New!" },
    detail: { de: "Künstliche Intelligenz ist ein Werkzeug. Wir integrieren KI in Ihre Prozesse — von Chatbots über Dokumentenanalyse bis zur prädiktiven Wartung.", en: "Artificial intelligence is a tool. We integrate AI into your processes — from chatbots and document analysis to predictive maintenance." },
    features: { de: ["LLM & Chatbot-Integration","Dokumentenverarbeitung","Prädiktive Analytik","Ethik & Compliance"], en: ["LLM & Chatbot Integration","Document Processing","Predictive Analytics","Ethics & Compliance"] },
    ctaHref: "https://digi-line.de/ki-integration", ctaText: { de: "KI entdecken", en: "Explore AI" } },
  { id: "it-sicherheit", icon: "🔒", isNew: false,
    name: { de: "IT-Sicherheit", en: "IT Security" },
    summary: { de: "Umfassender Schutz für Ihre digitale Infrastruktur — proaktiv und zuverlässig.", en: "Comprehensive protection for your digital infrastructure — proactive and reliable." },
    detail: { de: "Ohne Sicherheit keine Innovation. Wir schützen Ihre Systeme mit modernsten Methoden — von Penetration-Testing über Security-by-Design bis zur 24/7-Überwachung.", en: "No innovation without security. We protect your systems with state-of-the-art methods — from penetration testing to 24/7 monitoring." },
    features: { de: ["Penetration Testing","Security-by-Design","24/7 Monitoring","Compliance & Audits"], en: ["Penetration Testing","Security-by-Design","24/7 Monitoring","Compliance & Audits"] },
    ctaHref: "https://digi-line.de/it-sicherheit", ctaText: { de: "Absichern lassen", en: "Get protected" } }
];

/* ───────────────────────────────────────────────────────────────────────
   I18N
   ─────────────────────────────────────────────────────────────────────── */
var DICT = {
  de: { "nav.services":"Leistungen","nav.about":"Über uns","nav.contact":"Kontakt","nav.privacy":"Datenschutz","nav.tos":"AGB",
        "hero.title":"Digitale Lösung.<br>Flüssig. Lebendig.","hero.sub":"Wir gestalten Technologie, die sich anfühlt — nicht nur funktioniert.",
        "hero.cta":"Leistungen entdecken","services.heading":"Unsere Leistungen",
        "panel.title":"Schnellzugriff","panel.weather":"Berlin","panel.uptime":"Uptime","panel.secure":"Aktiv","panel.security":"Sicherheit",
        "about.heading":"Warum digi-line","about.precision":"Präzision","about.precision.desc":"Jedes Pixel, jede Animation, jede Interaktion ist bewusst gestaltet.",
        "about.fluid":"Fluidität","about.fluid.desc":"Technologie, die fließt — nicht stockt. Natürliche Bewegung überall.",
        "about.depth":"Tiefe","about.depth.desc":"Glasklar transparent. Mehrschichtig. Echtes optisches Volumen.",
        "contact.heading":"Kontakt","contact.placeholder":"Ihre Nachricht...","contact.send":"Senden",
        "footer.tagline":"Digitale Lösung. Flüssig. Lebendig.","footer.rights":"Alle Rechte vorbehalten." },
  en: { "nav.services":"Services","nav.about":"About","nav.contact":"Contact","nav.privacy":"Privacy","nav.tos":"Terms",
        "hero.title":"Digital Solution.<br>Fluid. Alive.","hero.sub":"We craft technology that feels — not just functions.",
        "hero.cta":"Discover Services","services.heading":"Our Services",
        "panel.title":"Quick Access","panel.weather":"Berlin","panel.uptime":"Uptime","panel.secure":"Active","panel.security":"Security",
        "about.heading":"Why digi-line","about.precision":"Precision","about.precision.desc":"Every pixel, every animation, every interaction is deliberately crafted.",
        "about.fluid":"Fluidity","about.fluid.desc":"Technology that flows — never stutters. Natural motion everywhere.",
        "about.depth":"Depth","about.depth.desc":"Crystal transparent. Multilayered. Real optical volume.",
        "contact.heading":"Contact","contact.placeholder":"Your message...","contact.send":"Send",
        "footer.tagline":"Digital Solution. Fluid. Alive.","footer.rights":"All rights reserved." }
};

var lang = (function () { try { return localStorage.getItem("dl-lang") || "de"; } catch (e) { return "de"; } })();
function t(k) { return (DICT[lang] && DICT[lang][k]) || DICT.de[k] || k; }

function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(function (el) { var k = el.getAttribute("data-i18n"); if (k) el.innerHTML = t(k); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) { var k = el.getAttribute("data-i18n-placeholder"); if (k) el.placeholder = t(k); });
  document.querySelectorAll("#langToggle").forEach(function (b) { b.textContent = lang === "de" ? "EN" : "DE"; });
  renderExpandingCards();
}

function toggleLang() { lang = lang === "de" ? "en" : "de"; try { localStorage.setItem("dl-lang", lang); } catch (e) {} applyI18n(); }
document.getElementById("langToggle").onclick = toggleLang;

/* ───────────────────────────────────────────────────────────────────────
   WEBGL BACKGROUND (adapted from liquid-glass-webgl.html)
   — Multiple refractive glass orbs floating in the scene
   ─────────────────────────────────────────────────────────────────────── */
var canvas = document.getElementById("webgl-bg");
var gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");

if (gl) {
  function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  var vsSource = "attribute vec2 position;void main(){gl_Position=vec4(position,0.0,1.0);}";

  // Fragment shader with multiple glass orbs
  var fsSource = [
    "precision mediump float;",
    "uniform vec3 iResolution;",
    "uniform float iTime;",
    "uniform vec4 iMouse;",
    "",
    "float sdRoundBox(vec2 p,vec2 b,float r){",
    "  vec2 q=abs(p)-b+r;",
    "  return min(max(q.x,q.y),0.0)+length(max(q,0.0))-r;",
    "}",
    "",
    "float glassOrb(vec2 uv,vec2 center,vec2 size,float t){",
    "  vec2 m=uv-center;",
    "  m.x*=iResolution.x/iResolution.y;",
    "  vec2 sz=size*0.5;",
    "  float d=sdRoundBox(m,sz,sz.x*0.35);",
    "  float mask=1.0-smoothstep(-0.01,0.01,d);",
    "  return mask;",
    "}",
    "",
    "vec3 orbLighting(vec2 uv,vec2 center,vec2 size,float t){",
    "  vec2 m=uv-center;",
    "  m.x*=iResolution.x/iResolution.y;",
    "  vec2 sz=size*0.5;",
    "  float d=sdRoundBox(m,sz,sz.x*0.35);",
    "  float mask=1.0-smoothstep(-0.01,0.01,d);",
    "  float inner=1.0-smoothstep(-0.05,0.0,d);",
    "",
    "  // Edge fresnel",
    "  float fres=1.0-smoothstep(-0.06,-0.01,d);",
    "  fres-=inner;",
    "  fres=clamp(fres,0.0,1.0);",
    "",
    "  // Specular",
    "  vec2 specDir=normalize(vec2(-0.3,0.5));",
    "  float spec=pow(max(dot(normalize(m-specDir*0.02),specDir),0.0),32.0);",
    "",
    "  // Base color",
    "  vec3 col=vec3(0.04,0.06,0.12);",
    "  col+=vec3(0.45,0.95,1.0)*spec*0.7*mask;",
    "  col+=vec3(0.47,0.42,1.0)*fres*0.35;",
    "  col+=vec3(0.3,0.3,0.4)*inner*0.1;",
    "",
    "  return col*mask;",
    "}",
    "",
    "void main(){",
    "  vec2 uv=gl_FragCoord.xy/iResolution.xy;",
    "",
    "  // Background gradient",
    "  vec3 bg=mix(vec3(0.02,0.03,0.09),vec3(0.04,0.07,0.19),uv.y);",
    "",
    "  // Subtle aurora",
    "  float a1=sin(uv.x*3.0+iTime*0.3)*cos(uv.y*2.0-iTime*0.2)*0.04;",
    "  float a2=sin(uv.x*5.0-iTime*0.2)*cos(uv.y*3.0+iTime*0.15)*0.03;",
    "  bg+=vec3(0.0,0.3,0.5)*max(a1,0.0);",
    "  bg+=vec3(0.3,0.1,0.5)*max(a2,0.0);",
    "",
    "  vec3 col=bg;",
    "",
    "  // Define orbs with animated positions",
    "  vec2 orbs[5];",
    "  vec2 sizes[5];",
    "  orbs[0]=vec2(0.2+sin(iTime*0.4)*0.08,0.65+cos(iTime*0.3)*0.06);",
    "  sizes[0]=vec2(0.12,0.18);",
    "  orbs[1]=vec2(0.8+cos(iTime*0.35)*0.06,0.4+sin(iTime*0.45)*0.05);",
    "  sizes[1]=vec2(0.1,0.15);",
    "  orbs[2]=vec2(0.5+sin(iTime*0.25)*0.1,0.8+cos(iTime*0.3)*0.04);",
    "  sizes[2]=vec2(0.08,0.12);",
    "  orbs[3]=vec2(0.15+cos(iTime*0.3)*0.05,0.25+sin(iTime*0.4)*0.07);",
    "  sizes[3]=vec2(0.07,0.1);",
    "  orbs[4]=vec2(0.85+sin(iTime*0.5)*0.04,0.75+cos(iTime*0.35)*0.05);",
    "  sizes[4]=vec2(0.06,0.09);",
    "",
    "  for(int i=0;i<5;i++){",
    "    // Refraction: offset UV for area behind orb",
    "    vec2 m=uv-orbs[i];",
    "    m.x*=iResolution.x/iResolution.y;",
    "    float d=sdRoundBox(m,sizes[i]*0.5,sizes[i].x*0.175);",
    "    float mask=1.0-smoothstep(-0.01,0.01,d);",
    "",
    "    if(mask>0.0){",
    "      // Lens refraction",
    "      float refractAmount=0.03*d*100.0;",
    "      vec2 refractedUV=uv+(uv-orbs[i])*refractAmount;",
    "      vec3 behind=mix(",
    "        mix(vec3(0.02,0.03,0.09),vec3(0.04,0.07,0.19),refractedUV.y),",
    "        vec3(0.45,0.95,1.0),",
    "        0.03",
    "      );",
    "      col=mix(col,behind+orbLighting(uv,orbs[i],sizes[i],iTime),mask);",
    "    }",
    "  }",
    "",
    "  // Mouse glow",
    "  vec2 mUV=iMouse.xy/iResolution.xy;",
    "  float mDist=length(uv-mUV);",
    "  col+=vec3(0.3,0.9,1.0)*exp(-mDist*8.0)*0.06;",
    "",
    "  // Vignette",
    "  float vig=1.0-dot((uv-0.5)*1.2,(uv-0.5)*1.2);",
    "  col*=max(vig,0.4);",
    "",
    "  gl_FragColor=vec4(col,1.0);",
    "}"
  ].join("\n");

  function createShader(type, source) {
    var s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error("Shader error:", gl.getShaderInfoLog(s)); gl.deleteShader(s); return null; }
    return s;
  }

  var vs = createShader(gl.VERTEX_SHADER, vsSource);
  var fs = createShader(gl.FRAGMENT_SHADER, fsSource);
  var prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var pos = gl.getAttribLocation(prog, "position");
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

  var uRes = gl.getUniformLocation(prog, "iResolution");
  var uTime = gl.getUniformLocation(prog, "iTime");
  var uMouse = gl.getUniformLocation(prog, "iMouse");

  var mouseGL = { x: 0, y: 0 };
  document.addEventListener("pointermove", function (e) {
    mouseGL.x = e.clientX;
    mouseGL.y = canvas.height - e.clientY;
  });

  var startTime = performance.now();
  function renderGL() {
    var t = (performance.now() - startTime) / 1000;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform3f(uRes, canvas.width, canvas.height, 1);
    gl.uniform1f(uTime, t);
    gl.uniform4f(uMouse, mouseGL.x, mouseGL.y, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(renderGL);
  }
  renderGL();
}

/* ───────────────────────────────────────────────────────────────────────
   SCROLL HANDLING
   ─────────────────────────────────────────────────────────────────────── */
var lastSY = 0;
window.addEventListener("scroll", function () {
  var sy = window.scrollY || window.pageYOffset;
  var hdr = document.querySelector(".site-header");
  if (sy > 50) hdr.classList.add("scrolled"); else hdr.classList.remove("scrolled");

  // Glass slabs fade out
  var heroH = document.getElementById("hero").getBoundingClientRect().height;
  var ratio = Math.max(0, 1 - sy / (heroH * 0.5));
  document.querySelectorAll(".glass-slab").forEach(function (s) { s.style.opacity = ratio; s.style.transform = "translateY(-50%) scale(" + (0.6 + 0.4 * ratio) + ")"; });

  lastSY = sy;
}, { passive: true });

/* ───────────────────────────────────────────────────────────────────────
   HERO CTA
   ─────────────────────────────────────────────────────────────────────── */
document.getElementById("heroCta").addEventListener("click", function () {
  document.getElementById("services").scrollIntoView({ behavior: "smooth" });
});

/* ───────────────────────────────────────────────────────────────────────
   EXPANDING CARDS (from Expanding Cards.md pattern)
   ─────────────────────────────────────────────────────────────────────── */
function renderExpandingCards() {
  var container = document.getElementById("expandingCards");
  var wasActive = container.querySelector(".exp-card.active");
  var activeId = wasActive ? wasActive.getAttribute("data-sid") : null;

  container.innerHTML = "";
  SERVICES.forEach(function (svc) {
    var card = document.createElement("div");
    card.className = "exp-card" + (activeId === svc.id ? " active" : "");
    card.setAttribute("data-sid", svc.id);

    var h = '<div class="exp-card-header">';
    h += '<span class="exp-card-icon">' + svc.icon + '</span>';
    h += '<span class="exp-card-name">' + svc.name[lang] + '</span>';
    if (svc.isNew) h += '<span class="exp-card-badge">NEW</span>';
    h += '<span class="exp-card-arrow">▼</span>';
    h += '</div>';

    h += '<div class="exp-card-body">';
    h += '<p>' + svc.detail[lang] + '</p>';
    h += '<ul>' + svc.features[lang].map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>";
    h += '<a href="' + svc.ctaHref + '" class="exp-card-cta" target="_blank" rel="noopener">' + svc.ctaText[lang] + ' →</a>';
    h += '</div>';

    card.innerHTML = h;

    card.addEventListener("click", function (e) {
      // Don't collapse when clicking the CTA link
      if (e.target.closest(".exp-card-cta")) return;
      addRipple(card, e);
      toggleCard(card);
    });

    container.appendChild(card);
  });
}

function toggleCard(card) {
  var allCards = document.querySelectorAll(".exp-card");
  var wasActive = card.classList.contains("active");

  allCards.forEach(function (c) { c.classList.remove("active"); });

  if (!wasActive) {
    card.classList.add("active");
    // Trigger slab birth
    var idx = SERVICES.findIndex(function (s) { return s.id === card.getAttribute("data-sid"); });
    triggerSlabBirth(idx);
    // Scroll card into view
    setTimeout(function () { card.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 100);
  }
}

function addRipple(el, e) {
  var rect = el.getBoundingClientRect();
  var rp = document.createElement("span");
  rp.className = "ripple";
  var sz = Math.max(rect.width, rect.height);
  rp.style.width = rp.style.height = sz + "px";
  rp.style.left = (e.clientX - rect.left - sz / 2) + "px";
  rp.style.top = (e.clientY - rect.top - sz / 2) + "px";
  el.appendChild(rp);
  rp.addEventListener("animationend", function () { rp.remove(); });
}

/* ───────────────────────────────────────────────────────────────────────
   DOCK → Expanding Card interaction
   ─────────────────────────────────────────────────────────────────────── */
document.querySelectorAll(".dock-icon").forEach(function (icon) {
  icon.addEventListener("click", function () {
    var sid = icon.getAttribute("data-svc");
    // Scroll to services
    document.getElementById("services").scrollIntoView({ behavior: "smooth" });
    // Open the matching card after scroll
    setTimeout(function () {
      var card = document.querySelector('.exp-card[data-sid="' + sid + '"]');
      if (card && !card.classList.contains("active")) toggleCard(card);
      else if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 500);
  });
});

/* ───────────────────────────────────────────────────────────────────────
   SLAB BIRTH ANIMATION
   ─────────────────────────────────────────────────────────────────────── */
function triggerSlabBirth(idx) {
  var slabs = document.querySelectorAll(".glass-slab");
  var slab = idx < SERVICES.length / 2 ? slabs[0] : slabs[1];
  slab.classList.remove("birthing");
  void slab.offsetWidth;
  slab.classList.add("birthing");
  slab.addEventListener("animationend", function () { slab.classList.remove("birthing"); }, { once: true });
}

/* ───────────────────────────────────────────────────────────────────────
   DRAGGABLE GLASS PANEL (from menu.html — GSAP Draggable)
   ─────────────────────────────────────────────────────────────────────── */
var panel = document.getElementById("glassPanel");
var panelToggle = document.getElementById("gpToggle");

if (typeof gsap !== "undefined" && typeof Draggable !== "undefined") {
  gsap.registerPlugin(Draggable);

  var dragInstance = Draggable.create(panel, {
    type: "x,y",
    inertia: false,
    onRelease: function () {
      gsap.to(panel, { x: 0, y: 0, duration: 1.5, ease: "elastic.out(1,0.3)" });
    }
  });

  // Toggle expand
  panelToggle.addEventListener("click", function (e) {
    e.stopPropagation();
    panel.classList.toggle("expanded");
    if (panel.classList.contains("expanded")) {
      gsap.to(panel, { width: 340, duration: 0.5, ease: "elastic.out(1,0.5)" });
    } else {
      gsap.to(panel, { width: 280, duration: 0.5, ease: "elastic.out(1,0.5)" });
    }
  });
}

/* ───────────────────────────────────────────────────────────────────────
   NEUMORPHISM SEARCH BAR (from Neumorphism Search Bar.md)
   ─────────────────────────────────────────────────────────────────────── */
var neuInput = document.getElementById("neuInput");
var neuFinder = document.getElementById("neuFinder");

if (neuInput) {
  neuInput.addEventListener("focus", function () { neuFinder.classList.add("active"); });
  neuInput.addEventListener("blur", function () { if (!neuInput.value.length) neuFinder.classList.remove("active"); });

  // Prevent actual form submission, just animate
  neuInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && neuInput.value.length > 0) {
      neuFinder.classList.add("processing");
      neuFinder.classList.remove("active");
      neuInput.disabled = true;
      setTimeout(function () {
        neuFinder.classList.remove("processing");
        neuInput.disabled = false;
        if (neuInput.value.length > 0) neuFinder.classList.add("active");
      }, 1200);
    }
  });
}

/* ───────────────────────────────────────────────────────────────────────
   JELLY CLICK (spring physics on press)
   ─────────────────────────────────────────────────────────────────────── */
function jellyPress(selector) {
  document.addEventListener("pointerdown", function (e) {
    var el = e.target.closest(selector);
    if (!el) return;
    el.style.transition = "transform .1s ease";
    el.style.transform = "scale(.94)";
  });
  document.addEventListener("pointerup", function () {
    document.querySelectorAll(selector).forEach(function (el) {
      el.style.transition = "transform .5s cubic-bezier(.175,.885,.32,1.275)";
      el.style.transform = "";
    });
  });
}
jellyPress(".hero-cta,.contact-cta,.exp-card-cta");

/* ───────────────────────────────────────────────────────────────────────
   SCROLL REVEAL ANIMATIONS (GSAP)
   ─────────────────────────────────────────────────────────────────────── */
if (typeof gsap !== "undefined") {
  // Hero entrance
  gsap.from(".hero-glass-card", { opacity: 0, y: 60, scale: 0.92, duration: 1.2, ease: "elastic.out(1,0.6)", delay: 0.3 });
  gsap.from(".hero-sub", { opacity: 0, y: 30, duration: 0.8, delay: 0.7 });
  gsap.from(".hero-cta", { opacity: 0, y: 20, scale: 0.9, duration: 0.6, delay: 0.9 });

  // Glass slabs slide in
  gsap.from(".slab-left", { x: -120, opacity: 0, duration: 1.2, ease: "elastic.out(1,0.5)", delay: 0.5 });
  gsap.from(".slab-right", { x: 120, opacity: 0, duration: 1.2, ease: "elastic.out(1,0.5)", delay: 0.5 });

  // Section headings + about cards — use IntersectionObserver
  var revealTargets = [
    { sel: ".section-heading", from: { opacity: 0, y: 40, duration: 0.8 } },
    { sel: ".about-card", from: { opacity: 0, y: 50, scale: 0.9, stagger: 0.15, duration: 0.8, ease: "elastic.out(1,0.6)" } }
  ];
  revealTargets.forEach(function (cfg) {
    var els = document.querySelectorAll(cfg.sel);
    if (!els.length) return;
    // Set initial hidden state
    gsap.set(els, cfg.from);
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          gsap.to(entry.target, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "elastic.out(1,0.6)" });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el) { obs.observe(el); });
  });

  // Glass panel slide in
  gsap.from(".glass-panel-draggable", { x: 100, opacity: 0, duration: 1, delay: 1.5, ease: "elastic.out(1,0.5)" });
}

/* ───────────────────────────────────────────────────────────────────────
   POINTER-TRACKED SPECULAR HIGHLIGHTS on glass cards
   ─────────────────────────────────────────────────────────────────────── */
document.addEventListener("pointermove", function (e) {
  // Move specular highlight on hero glass card
  var card = document.querySelector(".hero-glass-card");
  if (card) {
    var rect = card.getBoundingClientRect();
    var px = ((e.clientX - rect.left) / rect.width * 100);
    var py = ((e.clientY - rect.top) / rect.height * 100);
    card.style.setProperty("--mx", px + "%");
    card.style.setProperty("--my", py + "%");
  }
});

/* ───────────────────────────────────────────────────────────────────────
   KEYBOARD NAV DETECTION
   ─────────────────────────────────────────────────────────────────────── */
document.addEventListener("keydown", function () { document.body.classList.add("kb-nav"); });
document.addEventListener("mousedown", function () { document.body.classList.remove("kb-nav"); });

/* ───────────────────────────────────────────────────────────────────────
   INIT
   ─────────────────────────────────────────────────────────────────────── */
applyI18n();

})();
