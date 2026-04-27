import React, { useEffect, useState, useRef } from "react";

/* ═══════════════════════════════════════════ DATA ═══ */
const skills = {
  "Microcontrollers": ["Arduino Uno/Mega", "ESP32", "ESP8266"],
  "PLC Systems": ["PLC Siemens S7", "PLC Omron CP/CJ"],
  "IoT & Cloud": ["IoT Integration", "Telegram Bot API", "Google Sheets API", "Embedded WebServer"],
  "Electrical": ["Control Panel Design", "Electrical Installation", "Troubleshooting", "K3L"],
  "Software & Tools": ["VSCode", "Arduino IDE", "Antigravity AI", "R Studio", "Excel Advanced", "HMI/SCADA"],
};

const secSkills = ["Nmap", "SQL Injection", "Ncat", "ESP32 + CC1101", "RF 433MHz", "Signal Jamming", "Network Recon", "Port Scanning", "Packet Analysis"];

const experiences = [
  {
    role: "Internship Engineer",
    company: "PT Pelabuhan Indonesia (Pelindo)",
    period: "Okt 2024 � Mei 2025",
    items: [
      "Maintenance & repair alat berat industri: RTG, Container Crane, Terminal Truck",
      "Troubleshooting electrical & control systems pada peralatan pelabuhan",
      "Assembly control panel & automation testing pada sistem industri",
    ],
  },
  {
    role: "Academic & Freelance Projects",
    company: "Self-directed / Bisnis Mandiri",
    period: "2024 � 2025",
    items: [
      "IoT monitoring & inventory system: ESP32, barcode scanner, Google Sheets, Telegram Bot",
      "Control panel design & electrical installation untuk automation prototype",
      "Embedded WebServer dashboard dengan live sensor data tanpa server eksternal",
    ],
  },
];

const projects = [
  { number: "01", icon: "📦", title: "IoT Inventory Monitoring System", desc: "Sistem monitoring inventaris real-time berbasis ESP32 dengan barcode scanner. Data tersinkron otomatis ke Google Sheets dan notifikasi dikirim via Telegram Bot setiap ada perubahan stok.", tags: ["ESP32", "Barcode Scanner", "Google Sheets", "Telegram Bot", "WebServer"] },
  { number: "02", icon: "⚡", title: "Industrial Control Panel Design", desc: "Perancangan & implementasi panel kontrol industri lengkap: PLC Siemens, full wiring diagram, power distribution, dan electrical installation hingga pengujian sistem otomasi.", tags: ["PLC Siemens", "Control Panel", "Wiring", "HMI", "Automation"] },
  { number: "03", icon: "🖥️", title: "Automation Web Server Dashboard", desc: "Dashboard monitoring berbasis web di-host langsung di ESP8266. Live sensor data divisualisasikan tanpa server eksternal � semua embedded dalam mikrokontroler.", tags: ["ESP8266", "Embedded WebServer", "Live Sensor", "HTTP API", "Real-time"] },
];

const secFindings = [
  {
    icon: "📡",
    label: "RF / Wireless Security",
    title: "Keyless Remote Signal Jamming",
    body: "Menemukan celah keamanan pada sistem remote keyless sepeda motor dan mobil. Frekuensi komunikasi 433MHz tidak terproteksi secara kriptografis, sehingga sinyal dapat dijamming menggunakan modul ESP32 + CC1101 � menyebabkan remote tidak berfungsi.",
    tags: ["ESP32 + CC1101", "433MHz RF", "Signal Jamming", "Keyless Entry", "Physical Layer"],
    status: "Research Finding",
  },
  {
    icon: "🔐",
    label: "Web / Network Security",
    title: "Database Port Exposure � uho.ac.id",
    body: "Menemukan exposed database port dan potensi SQL Injection pada infrastruktur web uho.ac.id melalui reconnaissance Nmap, pengujian query injection, dan validasi dengan Ncat. Bersifat responsible disclosure.",
    tags: ["Nmap", "SQL Injection", "Ncat", "Port Scanning", "Network Recon"],
    status: "Responsible Disclosure",
  },
];

const contacts = [
  { icon: "✉️", label: "Email", value: "fauzhan0822@gmail.com", href: "mailto:fauzhan0822@gmail.com" },
  { icon: "📱", label: "WhatsApp / Phone", value: "+62 852-2062-5584", href: "tel:+6285220625584" },
  { icon: "🐙", label: "GitHub", value: "github.com/ojanjungler681", href: "https://github.com/ojanjungler681" },
  { icon: "💼", label: "LinkedIn", value: "muhammad-fauzan-suharman", href: "https://linkedin.com/in/muhammad-fauzan-suharman" },
];

const navLinks = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#security", label: "security" },
  { href: "#contact", label: "contact" },
];

/* ═════════════════════════════ STYLES ═══ */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700&family=Syne:wght@400;600;700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#0a0a0f;--bg2:#0c0c16;--bg3:#11111e;
  --accent:#00e5a0;--accent2:#00b87a;--accent3:#00c6ff;
  --red:#ff4466;
  --glow:rgba(0,229,160,.16);--glow2:rgba(0,229,160,.38);
  --text:#e8e8f0;--text2:#8888a8;
  --border:rgba(0,229,160,.11);--card:rgba(13,13,24,.9);
  --mono:'Space Mono',monospace;--disp:'Syne',sans-serif;
  --r:14px;--tr:.35s cubic-bezier(.4,0,.2,1);
}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:var(--disp);overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");opacity:.024;pointer-events:none;z-index:9999}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:var(--bg)}
::-webkit-scrollbar-thumb{background:var(--accent2);border-radius:3px}

@keyframes fadeUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
@keyframes float2{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes pulse-ring{0%{transform:scale(.9);box-shadow:0 0 0 0 var(--glow2)}70%{transform:scale(1);box-shadow:0 0 0 18px rgba(0,229,160,0)}100%{transform:scale(.9)}}
@keyframes grad-shift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes glitch1{0%,100%{clip-path:inset(0 0 95% 0);transform:translate(3px,0)}20%{clip-path:inset(15% 0 65% 0);transform:translate(-4px,0)}40%{clip-path:inset(40% 0 40% 0);transform:translate(2px,0)}60%{clip-path:inset(70% 0 10% 0);transform:translate(-2px,0)}80%{clip-path:inset(85% 0 2% 0);transform:translate(4px,0)}}
@keyframes glitch2{0%,100%{clip-path:inset(90% 0 0 0);transform:translate(-3px,0)}20%{clip-path:inset(60% 0 25% 0);transform:translate(4px,0)}40%{clip-path:inset(30% 0 55% 0);transform:translate(-2px,0)}60%{clip-path:inset(10% 0 80% 0);transform:translate(3px,0)}80%{clip-path:inset(0% 0 90% 0);transform:translate(-4px,0)}}
@keyframes scanline{0%{top:0%}100%{top:100%}}
@keyframes neon-pulse{0%,100%{box-shadow:0 0 6px var(--accent),0 0 16px var(--glow)}50%{box-shadow:0 0 12px var(--accent),0 0 32px var(--glow2),0 0 60px rgba(0,229,160,.1)}}
@keyframes stagger-in{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}
@keyframes number-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}

.reveal{opacity:0;transform:translateY(44px);transition:opacity .7s ease,transform .7s ease}
.reveal.visible{opacity:1;transform:none}
.reveal-left{opacity:0;transform:translateX(-40px);transition:opacity .7s ease,transform .7s ease}
.reveal-left.visible{opacity:1;transform:none}
.reveal-right{opacity:0;transform:translateX(40px);transition:opacity .7s ease,transform .7s ease}
.reveal-right.visible{opacity:1;transform:none}

.navbar{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:0 clamp(1.5rem,5vw,4rem);height:66px;backdrop-filter:blur(22px) saturate(1.5);border-bottom:1px solid var(--border);transition:background var(--tr)}
.nav-logo{font-family:var(--mono);font-size:.95rem;color:var(--accent);text-decoration:none;letter-spacing:.05em}
.nav-logo-bracket{color:var(--text2)}
.nav-links{display:flex;gap:1.8rem;list-style:none}
.nav-links a{font-family:var(--mono);font-size:.75rem;color:var(--text2);text-decoration:none;letter-spacing:.07em;transition:color var(--tr);position:relative;padding-bottom:4px}
.nav-links a::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform var(--tr)}
.nav-links a:hover{color:var(--accent)}
.nav-links a:hover::after{transform:scaleX(1)}
.hamburger{display:none;flex-direction:column;gap:5px;cursor:pointer;padding:6px;background:none;border:none}
.hamburger span{width:24px;height:2px;background:var(--accent);border-radius:2px;transition:var(--tr);display:block}
.mobile-menu{display:none;position:fixed;inset:66px 0 0 0;z-index:99;background:rgba(10,10,15,.98);backdrop-filter:blur(24px);flex-direction:column;align-items:center;justify-content:center;gap:2.5rem}
.mobile-menu.open{display:flex;animation:fadeIn .2s ease}
.mobile-menu a{font-family:var(--mono);font-size:1.1rem;color:var(--text2);text-decoration:none;transition:color var(--tr)}
.mobile-menu a:hover{color:var(--accent)}

.hero{min-height:100vh;display:flex;align-items:center;padding-top:66px;position:relative;overflow:hidden}
.hero-inner{max-width:1200px;margin:0 auto;padding:0 clamp(1.5rem,8vw,10rem);width:100%;position:relative;z-index:2}
.hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(0,229,160,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,160,.04) 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(ellipse at 55% 50%,rgba(0,0,0,.7) 0%,transparent 68%);pointer-events:none}
.hero-orb{position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none}
.hero-orb-a{width:540px;height:540px;background:rgba(0,229,160,.065);right:-60px;top:5%;animation:float 9s ease-in-out infinite}
.hero-orb-b{width:340px;height:340px;background:rgba(0,198,255,.045);right:190px;top:48%;animation:float 12s ease-in-out infinite reverse}
.hero-orb-c{width:200px;height:200px;background:rgba(0,229,160,.04);left:10%;bottom:15%;animation:float2 7s ease-in-out infinite}
.hero-badge{display:inline-flex;align-items:center;gap:.5rem;font-family:var(--mono);font-size:.7rem;letter-spacing:.14em;color:var(--accent);background:var(--glow);border:1px solid var(--border);border-radius:100px;padding:.38rem 1rem;margin-bottom:1.8rem;animation:fadeUp .5s .1s ease both}
.hero-badge-dot{width:7px;height:7px;background:var(--accent);border-radius:50%;animation:pulse-ring 2s infinite;flex-shrink:0}
.hero-name{font-family:var(--disp);font-size:clamp(2.6rem,7vw,5.8rem);font-weight:800;line-height:1.05;letter-spacing:-.02em;animation:fadeUp .6s .2s ease both}
.hero-name .highlight{background:linear-gradient(90deg,var(--accent),var(--accent3),var(--accent));background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:grad-shift 4s linear infinite}
.glitch-wrapper{position:relative;display:inline-block}
.glitch-wrapper::before,.glitch-wrapper::after{content:attr(data-text);position:absolute;top:0;left:0;width:100%;height:100%;font-family:var(--disp);font-size:inherit;font-weight:800;line-height:1.05}
.glitch-wrapper::before{color:rgba(255,68,102,.6);animation:glitch1 4s infinite linear}
.glitch-wrapper::after{color:rgba(0,198,255,.5);animation:glitch2 4s infinite linear}
.hero-tagline{font-family:var(--mono);font-size:clamp(.85rem,2vw,1.05rem);color:var(--text2);margin-top:1.2rem;letter-spacing:.04em;animation:fadeUp .6s .3s ease both}
.hero-tagline .cmd{color:var(--accent);margin-right:.4rem}
.hero-tagline .cursor{animation:blink 1.1s infinite;color:var(--accent)}
.hero-desc{max-width:560px;color:var(--text2);font-size:.97rem;line-height:1.9;margin-top:1.6rem;animation:fadeUp .6s .4s ease both}
.hero-cta{display:flex;gap:1rem;flex-wrap:wrap;margin-top:2.5rem;animation:fadeUp .6s .5s ease both}
.btn-primary{display:inline-flex;align-items:center;gap:.5rem;background:var(--accent);color:#060912;font-family:var(--mono);font-size:.8rem;font-weight:700;letter-spacing:.07em;padding:.85rem 1.9rem;border-radius:var(--r);border:none;cursor:pointer;text-decoration:none;transition:all var(--tr);box-shadow:0 0 28px var(--glow);position:relative;overflow:hidden}
.btn-primary:hover{background:#00ffb3;box-shadow:0 0 52px var(--glow2);transform:translateY(-3px)}
.btn-outline{display:inline-flex;align-items:center;gap:.5rem;background:transparent;color:var(--accent);font-family:var(--mono);font-size:.8rem;font-weight:700;letter-spacing:.07em;padding:.85rem 1.9rem;border-radius:var(--r);border:1px solid var(--accent);cursor:pointer;text-decoration:none;transition:all var(--tr)}
.btn-outline:hover{background:var(--glow);transform:translateY(-3px)}
.btn-red{display:inline-flex;align-items:center;gap:.5rem;background:rgba(255,68,102,.12);color:#ff4466;font-family:var(--mono);font-size:.8rem;font-weight:700;letter-spacing:.07em;padding:.85rem 1.9rem;border-radius:var(--r);border:1px solid rgba(255,68,102,.35);cursor:pointer;text-decoration:none;transition:all var(--tr)}
.btn-red:hover{background:rgba(255,68,102,.22);transform:translateY(-3px);box-shadow:0 0 24px rgba(255,68,102,.2)}
.hero-pills{display:flex;gap:1.5rem;margin-top:2.5rem;flex-wrap:wrap;animation:fadeUp .6s .65s ease both}
.hero-pill{font-family:var(--mono);font-size:.71rem;color:var(--text2);display:flex;align-items:center;gap:.4rem}

.sw{padding:6rem clamp(1.5rem,8vw,10rem);max-width:1200px;margin:0 auto}
.section-label{font-family:var(--mono);font-size:.7rem;letter-spacing:.18em;color:var(--accent);text-transform:uppercase;margin-bottom:.8rem;display:flex;align-items:center;gap:.7rem}
.section-label::before{content:'//';opacity:.45}
.section-label.red{color:#ff4466}
.section-title{font-family:var(--disp);font-size:clamp(1.8rem,4vw,2.7rem);font-weight:800;letter-spacing:-.02em;margin-bottom:3rem}

.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:start}
.about-text p{color:var(--text2);line-height:1.92;margin-bottom:1rem;font-size:.96rem}
.about-stats{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:2rem}
.stat-card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:1.25rem 1.5rem;backdrop-filter:blur(16px);transition:border-color var(--tr),box-shadow var(--tr),transform var(--tr);cursor:default}
.stat-card:hover{border-color:rgba(0,229,160,.42);box-shadow:0 6px 28px var(--glow);transform:translateY(-3px)}
.stat-value{font-family:var(--disp);font-size:2.1rem;font-weight:800;color:var(--accent)}
.stat-label{font-family:var(--mono);font-size:.7rem;color:var(--text2);letter-spacing:.07em;margin-top:.3rem}

.skills-side{display:flex;flex-direction:column;gap:2rem}
.skill-group-title{font-family:var(--mono);font-size:.7rem;color:var(--accent);letter-spacing:.12em;text-transform:uppercase;margin-bottom:.75rem}
.skill-tags{display:flex;flex-wrap:wrap;gap:.45rem}
.skill-tag{font-family:var(--mono);font-size:.7rem;letter-spacing:.06em;padding:.38rem .9rem;border-radius:6px;background:var(--bg3);border:1px solid var(--border);color:var(--text2);transition:all var(--tr);cursor:default;animation:stagger-in .4s ease both}
.skill-tag:hover{background:var(--glow);border-color:var(--accent);color:var(--accent);transform:translateY(-3px) scale(1.04)}
.cert-badge{display:inline-flex;align-items:center;gap:.55rem;background:linear-gradient(135deg,rgba(0,229,160,.12),rgba(0,198,255,.08));border:1px solid rgba(0,229,160,.25);border-radius:10px;padding:.65rem 1.1rem;font-family:var(--mono);font-size:.73rem;color:var(--accent);margin-right:.5rem;margin-bottom:.5rem;transition:all var(--tr)}
.cert-badge:hover{box-shadow:0 4px 22px var(--glow);transform:translateY(-2px)}

.timeline{position:relative;padding-left:2.5rem}
.timeline::before{content:'';position:absolute;left:0;top:8px;bottom:0;width:1px;background:linear-gradient(to bottom,var(--accent),transparent)}
.t-item{position:relative;margin-bottom:2.5rem}
.t-dot{position:absolute;left:-2.5rem;top:1.6rem;width:12px;height:12px;border-radius:50%;background:var(--bg);border:2px solid var(--accent);box-shadow:0 0 12px var(--glow2);transform:translateX(-5.5px)}
.t-card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:1.75rem 2rem;backdrop-filter:blur(16px);transition:border-color var(--tr),box-shadow var(--tr),transform var(--tr)}
.t-card:hover{border-color:rgba(0,229,160,.35);box-shadow:0 8px 44px rgba(0,229,160,.1);transform:translateX(8px)}
.t-meta{display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:.5rem;margin-bottom:.6rem}
.t-role{font-family:var(--disp);font-size:1.08rem;font-weight:700}
.t-period{font-family:var(--mono);font-size:.7rem;color:var(--accent);letter-spacing:.07em;white-space:nowrap;margin-top:4px}
.t-company{font-family:var(--mono);font-size:.78rem;color:var(--text2);margin-bottom:1rem}
.t-list{list-style:none;display:flex;flex-direction:column;gap:.55rem}
.t-list li{color:var(--text2);font-size:.88rem;line-height:1.65;padding-left:1.2rem;position:relative}
.t-list li::before{content:'�';position:absolute;left:0;color:var(--accent);font-weight:700}

.projects-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.5rem}
.p-card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:2rem;backdrop-filter:blur(16px);position:relative;overflow:hidden;transition:border-color var(--tr),box-shadow var(--tr);transform-style:preserve-3d;cursor:default}
.p-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,var(--glow) 0%,transparent 55%);opacity:0;transition:opacity var(--tr)}
.p-card:hover::before{opacity:1}
.p-card:hover{border-color:rgba(0,229,160,.4);box-shadow:0 16px 56px rgba(0,229,160,.13)}
.p-num{font-family:var(--mono);font-size:.66rem;color:var(--accent);letter-spacing:.14em;margin-bottom:1.2rem;opacity:.6}
.p-icon{font-size:2rem;margin-bottom:1rem}
.p-title{font-family:var(--disp);font-size:1.08rem;font-weight:700;margin-bottom:.75rem}
.p-desc{color:var(--text2);font-size:.87rem;line-height:1.78;margin-bottom:1.5rem}
.p-tags{display:flex;flex-wrap:wrap;gap:.4rem}
.p-tag{font-family:var(--mono);font-size:.63rem;letter-spacing:.06em;padding:.28rem .72rem;border-radius:5px;background:rgba(0,229,160,.08);border:1px solid rgba(0,229,160,.2);color:var(--accent)}
.p-glow{position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--accent),transparent);opacity:0;transition:opacity var(--tr)}
.p-card:hover .p-glow{opacity:1}

.sec-bg{background:linear-gradient(180deg,var(--bg) 0%,rgba(12,8,20,.95) 100%);position:relative;overflow:hidden}
.sec-bg::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,68,102,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,68,102,.03) 1px,transparent 1px);background-size:48px 48px;pointer-events:none}
.sec-scanline{position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(255,68,102,.3),transparent);top:0;animation:scanline 5s linear infinite;pointer-events:none}
.sec-intro{color:var(--text2);font-size:.97rem;line-height:1.88;max-width:640px;margin-bottom:3rem}
.sec-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1.5rem;margin-bottom:3rem}
.sec-card{background:rgba(18,10,22,.92);border:1px solid rgba(255,68,102,.18);border-radius:var(--r);padding:2rem;backdrop-filter:blur(16px);position:relative;overflow:hidden;transition:border-color var(--tr),box-shadow var(--tr),transform var(--tr);cursor:default}
.sec-card:hover{border-color:rgba(255,68,102,.45);box-shadow:0 12px 48px rgba(255,68,102,.12);transform:translateY(-5px)}
.sec-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,68,102,.06) 0%,transparent 55%);opacity:0;transition:opacity var(--tr)}
.sec-card:hover::before{opacity:1}
.sec-card-top{display:flex;align-items:center;gap:1rem;margin-bottom:1.2rem}
.sec-icon{width:46px;height:46px;border-radius:10px;background:rgba(255,68,102,.1);border:1px solid rgba(255,68,102,.3);display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0}
.sec-card-label{font-family:var(--mono);font-size:.66rem;letter-spacing:.12em;color:#ff4466;text-transform:uppercase;margin-bottom:.3rem}
.sec-card-title{font-family:var(--disp);font-size:1.05rem;font-weight:700}
.sec-card-body{color:var(--text2);font-size:.87rem;line-height:1.78;margin-bottom:1.4rem}
.sec-tags{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:1.25rem}
.sec-tag{font-family:var(--mono);font-size:.63rem;letter-spacing:.06em;padding:.28rem .72rem;border-radius:5px;background:rgba(255,68,102,.08);border:1px solid rgba(255,68,102,.22);color:#ff4466}
.sec-status{display:inline-flex;align-items:center;gap:.45rem;font-family:var(--mono);font-size:.68rem;letter-spacing:.08em;color:#ff4466;background:rgba(255,68,102,.08);border:1px solid rgba(255,68,102,.22);border-radius:100px;padding:.32rem .85rem}
.sec-status-dot{width:6px;height:6px;background:#ff4466;border-radius:50%;animation:pulse-ring 2s infinite}
.sec-skills{margin-top:2.5rem}
.sec-skill-title{font-family:var(--mono);font-size:.7rem;color:#ff4466;letter-spacing:.12em;text-transform:uppercase;margin-bottom:.75rem}
.disclosure-box{margin-top:2.5rem;background:rgba(255,68,102,.06);border:1px solid rgba(255,68,102,.2);border-radius:var(--r);padding:1.25rem 1.5rem;display:flex;gap:1rem;align-items:flex-start}
.disclosure-icon{font-size:1.3rem;flex-shrink:0;margin-top:2px}
.disclosure-text{font-family:var(--mono);font-size:.77rem;color:var(--text2);line-height:1.75}
.disclosure-text strong{color:#ff4466}

.c-intro{color:var(--text2);font-size:.97rem;line-height:1.88;max-width:580px;margin-bottom:3rem}
.c-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1.2rem}
.c-card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:1.5rem 1.75rem;backdrop-filter:blur(16px);display:flex;align-items:center;gap:1.2rem;text-decoration:none;transition:all var(--tr)}
.c-card:hover{border-color:rgba(0,229,160,.42);box-shadow:0 8px 36px rgba(0,229,160,.12);transform:translateY(-4px)}
.c-icon{width:46px;height:46px;border-radius:10px;background:var(--glow);border:1px solid rgba(0,229,160,.3);display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}
.c-label{font-family:var(--mono);font-size:.67rem;color:var(--text2);letter-spacing:.1em;text-transform:uppercase;margin-bottom:.3rem}
.c-value{font-family:var(--disp);font-size:.88rem;font-weight:600;color:var(--text);word-break:break-all}

.footer{border-top:1px solid var(--border);padding:2.5rem clamp(1.5rem,8vw,10rem);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;background:rgba(10,10,15,.7)}
.footer-copy{font-family:var(--mono);font-size:.7rem;color:var(--text2);letter-spacing:.06em}
.footer-copy span{color:var(--accent)}
.footer-back{font-family:var(--mono);font-size:.7rem;color:var(--text2);text-decoration:none;letter-spacing:.06em;transition:color var(--tr)}
.footer-back:hover{color:var(--accent)}

@media(max-width:768px){
  .about-grid{grid-template-columns:1fr;gap:2.5rem}
  .nav-links{display:none}
  .hamburger{display:flex}
  .sw{padding:4rem 1.5rem}
  .hero-inner{padding:0 1.5rem}
  .hero-orb-a{width:280px;height:280px;right:-50px}
  .hero-orb-b,.hero-orb-c{display:none}
  .timeline{padding-left:1.8rem}
  .footer{flex-direction:column;text-align:center}
}
`;

/* ═════════════════════════════ COMPONENTS ═══ */
function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; const ctx = cv.getContext('2d');
    let W = cv.width = window.innerWidth, H = cv.height = window.innerHeight;
    const mouse = { x: null, y: null };
    const pts = Array.from({ length: 65 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45,
      r: Math.random() * 1.4 + .5, a: Math.random() * .45 + .1,
    }));
    const onMouse = e => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener('mousemove', onMouse);
    const onResize = () => { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    let af;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        if (mouse.x != null) { const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy); if (d < 130) { p.vx -= dx / d * .06; p.vy -= dy / d * .06; } }
        p.vx *= .992; p.vy *= .992; p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(0,229,160,${p.a})`; ctx.fill();
      });
      pts.forEach((p, i) => pts.slice(i + 1).forEach(q => {
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 105) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = `rgba(0,229,160,${.09 * (1 - d / 105)})`; ctx.lineWidth = .6; ctx.stroke(); }
      }));
      af = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(af); window.removeEventListener('mousemove', onMouse); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }} />;
}

function TiltCard({ children, className, style, ...rest }) {
  const ref = useRef(null);
  const onMove = e => { const rect = ref.current.getBoundingClientRect(); const x = e.clientX - rect.left - rect.width / 2; const y = e.clientY - rect.top - rect.height / 2; ref.current.style.transform = `perspective(800px) rotateY(${x / 28}deg) rotateX(${-y / 28}deg) translateZ(6px)`; };
  const onLeave = () => { ref.current.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateZ(0)'; };
  return <div ref={ref} className={className} style={{ ...style, transition: 'transform .35s ease', willChange: 'transform' }} onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>{children}</div>;
}

function useTypewriter(words, speed = 80, pause = 1600) {
  const [display, setDisplay] = useState(''); const [wi, setWi] = useState(0); const [ci, setCi] = useState(0); const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[wi];
    const t = del
      ? setTimeout(() => { setDisplay(p => p.slice(0, -1)); if (display.length <= 1) { setDel(false); setWi(p => (p + 1) % words.length); setCi(0); } }, speed / 2)
      : setTimeout(() => { setDisplay(word.slice(0, ci + 1)); setCi(p => p + 1); if (ci >= word.length - 1) setTimeout(() => setDel(true), pause); }, speed);
    return () => clearTimeout(t);
  }, [display, del, wi, ci]);
  return display;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), (e.target.dataset.delay || 0) * 1); io.unobserve(e.target); } }), { threshold: .1 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ═════════════════════════════ PORTFOLIO ═══ */
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const typed = useTypewriter(["Automation Engineer", "Embedded Systems Dev", "IoT Integrator", "Ethical Pentester", "Control Panel Designer"]);
  useReveal();
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 30); window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn); }, []);

  return (
    <>
      <style>{STYLES}</style>

      <nav className="navbar" style={{ background: scrolled ? 'rgba(10,10,15,.97)' : 'rgba(10,10,15,.7)' }}>
        <a href="#hero" className="nav-logo"><span className="nav-logo-bracket">[</span>MFS<span className="nav-logo-bracket">]</span></a>
        <ul className="nav-links">{navLinks.map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
        <button className="hamburger" onClick={() => setMenuOpen(p => !p)} aria-label="Menu">
          <span style={{ transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
        </button>
      </nav>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>{navLinks.map(l => <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>)}</div>

      <section id="hero" className="hero">
        <ParticleCanvas />
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-a" /><div className="hero-orb hero-orb-b" /><div className="hero-orb hero-orb-c" />
        <div className="hero-inner">
          <div className="hero-badge"><span className="hero-badge-dot" /> Available for Opportunities</div>
          <h1 className="hero-name"><span className="glitch-wrapper" data-text="Muhammad">Muhammad</span><br /><span className="highlight">Fauzan</span> Suharman</h1>
          <p className="hero-tagline"><span className="cmd">$</span>{typed}<span className="cursor">_</span></p>
          <p className="hero-desc">D3 Teknik Otomasi Sistem Permesinan � Politeknik ATI Makassar � GPA 3.52/4.0. Berpengalaman dalam PLC, IoT integration, embedded systems, dan security research.</p>
          <div className="hero-cta">
            <a href="#contact" className="btn-primary">↗ Hire Me</a>
            <a href="#projects" className="btn-outline">View Projects</a>
            <a href="#security" className="btn-red">🔐 Security Research</a>
          </div>
          <div className="hero-pills">
            {[{ icon: "📍", text: "Kendari, Sulawesi Tenggara" }, { icon: "🎓", text: "D3 Otomasi � ATI Makassar" }, { icon: "🏆", text: "BNSP Certified" }, { icon: "🔐", text: "Ethical Pentester" }].map(p => (
              <span key={p.text} className="hero-pill">{p.icon} {p.text}</span>
            ))}
          </div>
        </div>
      </section>

      <div style={{ background: 'var(--bg)' }}>
        <div id="about" className="sw">
          <div className="reveal"><p className="section-label">about me</p><h2 className="section-title">Engineer � Builder � Problem Solver</h2></div>
          <div className="about-grid">
            <div className="about-text reveal-left">
              <p>Lulusan D3 Teknik Otomasi Sistem Permesinan dari Politeknik ATI Makassar dengan IPK 3.52/4.0. Fondasi kuat dalam electrical systems, control panel design, dan PLC.</p>
              <p>Selama internship di PT Pelabuhan Indonesia, terlibat langsung dalam maintenance alat berat: RTG, Container Crane, Terminal Truck � serta pengujian sistem otomasi industri.</p>
              <p>Selain automation, aktif di security research � menemukan vulnerabilitas RF keyless dan web infrastructure dengan pendekatan ethical &amp; responsible disclosure.</p>
              <div className="about-stats">
                {[{ raw: "3.52", label: "GPA / 4.0" }, { raw: "7+", label: "Months Internship" }, { raw: "10+", label: "IoT Projects" }, { raw: "2", label: "Certifications" }].map(s => (
                  <div className="stat-card" key={s.label}><div className="stat-value">{s.raw}</div><div className="stat-label">{s.label}</div></div>
                ))}
              </div>
            </div>
            <div id="skills" className="skills-side reveal-right">
              {Object.entries(skills).map(([group, tags], gi) => (
                <div key={group}><p className="skill-group-title">{group}</p><div className="skill-tags">{tags.map((tag, ti) => <span className="skill-tag" key={tag} style={{ animationDelay: `${(gi * 3 + ti) * 50}ms` }}>{tag}</span>)}</div></div>
              ))}
              <div><p className="skill-group-title">Certifications</p><span className="cert-badge">🏅 K3L Certified</span><span className="cert-badge">🏆 BNSP Mandor Otomasi Industri</span></div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: 'linear-gradient(180deg,var(--bg) 0%,var(--bg2) 100%)' }}>
        <div id="experience" className="sw">
          <div className="reveal"><p className="section-label">experience</p><h2 className="section-title">Work &amp; Projects</h2></div>
          <div className="timeline">
            {experiences.map((exp, i) => (
              <div className="t-item reveal" key={i} data-delay={i * 120}>
                <div className="t-dot" />
                <div className="t-card">
                  <div className="t-meta"><div><div className="t-role">{exp.role}</div><div className="t-company">{exp.company}</div></div><div className="t-period">{exp.period}</div></div>
                  <ul className="t-list">{exp.items.map((item, j) => <li key={j}>{item}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--bg)' }}>
        <div id="projects" className="sw">
          <div className="reveal"><p className="section-label">projects</p><h2 className="section-title">Featured Work</h2></div>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <TiltCard className="p-card reveal" key={i} data-delay={i * 100}>
                <div className="p-num"># {p.number}</div><div className="p-icon">{p.icon}</div>
                <h3 className="p-title">{p.title}</h3><p className="p-desc">{p.desc}</p>
                <div className="p-tags">{p.tags.map(t => <span className="p-tag" key={t}>{t}</span>)}</div>
                <div className="p-glow" />
              </TiltCard>
            ))}
          </div>
        </div>
      </div>

      <div id="security" className="sec-bg">
        <div className="sec-scanline" />
        <div className="sw">
          <div className="reveal"><p className="section-label red">ethical pentesting</p><h2 className="section-title">Security <span style={{ color: '#ff4466' }}>Research</span></h2></div>
          <p className="sec-intro reveal">Di luar automation engineering, saya aktif melakukan security research pada embedded systems dan infrastruktur web. Semua temuan dilakukan secara etis dan dilaporkan melalui responsible disclosure.</p>
          <div className="sec-grid">
            {secFindings.map((f, i) => (
              <TiltCard className="sec-card reveal" key={i} data-delay={i * 120}>
                <div className="sec-card-top"><div className="sec-icon">{f.icon}</div><div><div className="sec-card-label">{f.label}</div><div className="sec-card-title">{f.title}</div></div></div>
                <p className="sec-card-body">{f.body}</p>
                <div className="sec-tags">{f.tags.map(t => <span className="sec-tag" key={t}>{t}</span>)}</div>
                <span className="sec-status"><span className="sec-status-dot" />{f.status}</span>
              </TiltCard>
            ))}
          </div>
          <div className="sec-skills reveal"><p className="sec-skill-title">Security Toolset</p><div className="skill-tags">{secSkills.map((t, i) => <span key={t} className="skill-tag" style={{ borderColor: 'rgba(255,68,102,.22)', color: '#ff6680', background: 'rgba(255,68,102,.07)', animationDelay: `${i * 60}ms` }}>{t}</span>)}</div></div>
          <div className="disclosure-box reveal"><span className="disclosure-icon">⚠️</span><div className="disclosure-text"><strong>Disclaimer � Ethical &amp; Responsible Disclosure:</strong> Semua security research dilakukan dalam konteks etis sebagai upaya meningkatkan keamanan sistem. Tidak ada data yang dieksfiltrasi, tidak ada sistem yang dirusak. Temuan telah/akan dilaporkan ke pihak terkait.</div></div>
        </div>
      </div>

      <div style={{ background: 'linear-gradient(180deg,var(--bg2) 0%,var(--bg) 100%)' }}>
        <div id="contact" className="sw">
          <div className="reveal"><p className="section-label">contact</p><h2 className="section-title">Let's Connect</h2></div>
          <p className="c-intro reveal">Terbuka untuk peluang kerja, kolaborasi proyek, maupun diskusi teknis seputar automation, embedded systems, IoT, dan security research.</p>
          <div className="c-grid">
            {contacts.map((c, i) => <a href={c.href} className="c-card reveal" key={c.label} data-delay={i * 80} target="_blank" rel="noopener noreferrer"><div className="c-icon">{c.icon}</div><div><div className="c-label">{c.label}</div><div className="c-value">{c.value}</div></div></a>)}
          </div>
        </div>
      </div>

      <footer className="footer">
        <p className="footer-copy">� 2025 <span>Muhammad Fauzan Suharman</span> � Automation &amp; Security Engineer</p>
        <a href="#hero" className="footer-back">↑ back to top</a>
      </footer>
    </>
  );
}

