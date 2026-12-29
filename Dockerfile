<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
<title>QUEEN MD | Mini Pairing</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Orbitron:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --bg-deep: #08010a;
  --bg-dark: #0f0218;
  --bg-card: #13011f;
  --border-glow: rgba(255, 0, 200, 0.4);
  --neon-pink: #ff2d9e;
  --neon-cyan: #00f7ff;
  --neon-purple: #b300ff;
  --neon-gold: #ffcc44;
  --text-dim: #a07f9e;
  --text-bright: #ffe6ff;
  --shadow-glow: 0 0 15px rgba(255, 45, 158, 0.3);
}

body {
  background: var(--bg-deep);
  font-family: 'Space Grotesk', sans-serif;
  color: var(--text-bright);
  overflow-x: hidden;
  min-height: 100vh;
  cursor: crosshair;
}

/* Animated cyber grid */
.cyber-grid {
  position: fixed;
  inset: 0;
  z-index: 0;
  background-image: 
    linear-gradient(rgba(255, 45, 158, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 247, 255, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% { transform: translate(0, 0); }
  100% { transform: translate(40px, 40px); }
}

.particles-canvas {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: 0.7;
}

.scan-line {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, transparent, var(--neon-pink), var(--neon-cyan), transparent);
  z-index: 1000;
  animation: scanX 5s ease-in-out infinite;
  opacity: 0.6;
  pointer-events: none;
}

@keyframes scanX {
  0% { transform: translateX(-100%); }
  50% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}

/* Corner ornaments */
.corner {
  position: fixed;
  width: 70px;
  height: 70px;
  z-index: 100;
  pointer-events: none;
}

.corner-tl {
  top: 20px;
  left: 20px;
  border-top: 3px solid var(--neon-pink);
  border-left: 3px solid var(--neon-pink);
  box-shadow: 0 0 12px var(--neon-pink);
}

.corner-tr {
  top: 20px;
  right: 20px;
  border-top: 3px solid var(--neon-cyan);
  border-right: 3px solid var(--neon-cyan);
  box-shadow: 0 0 12px var(--neon-cyan);
}

.corner-bl {
  bottom: 20px;
  left: 20px;
  border-bottom: 3px solid var(--neon-cyan);
  border-left: 3px solid var(--neon-cyan);
  box-shadow: 0 0 12px var(--neon-cyan);
}

.corner-br {
  bottom: 20px;
  right: 20px;
  border-bottom: 3px solid var(--neon-pink);
  border-right: 3px solid var(--neon-pink);
  box-shadow: 0 0 12px var(--neon-pink);
}

/* MAIN APP */
#mainApp {
  position: relative;
  z-index: 20;
  display: block;
}

header {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 200;
  padding: 14px 28px;
  background: rgba(8, 1, 10, 0.85);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(255, 45, 158, 0.3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}

.logo-area {
  display: flex;
  align-items: center;
  gap: 14px;
}

.butterfly-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--neon-pink), var(--neon-purple));
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  box-shadow: 0 0 20px var(--neon-pink);
  animation: floatIcon 3s infinite alternate;
}

@keyframes floatIcon {
  0% { transform: translateY(0px); box-shadow: 0 0 10px var(--neon-pink);}
  100% { transform: translateY(-3px); box-shadow: 0 0 28px var(--neon-cyan);}
}

.logo-text {
  font-family: 'Orbitron', monospace;
  font-weight: 800;
  font-size: 1.5rem;
  letter-spacing: 3px;
  background: linear-gradient(135deg, #fff, var(--neon-pink), var(--neon-cyan));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.logo-text span {
  color: var(--neon-cyan);
  text-shadow: 0 0 8px var(--neon-cyan);
}

.status-badge {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.7rem;
  font-family: 'JetBrains Mono', monospace;
  background: rgba(0, 0, 0, 0.5);
  padding: 6px 14px;
  border-radius: 30px;
  border-left: 2px solid var(--neon-pink);
}

.blink-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--neon-cyan);
  box-shadow: 0 0 12px var(--neon-cyan);
  animation: blink 1.2s infinite;
}

@keyframes blink {
  0%,100%{ opacity: 1;}
  50%{ opacity: 0.2;}
}

/* container */
.container {
  max-width: 620px;
  margin: 0 auto;
  padding: 100px 20px 50px;
}

/* hero section */
.hero-glow {
  text-align: center;
  margin-bottom: 32px;
  position: relative;
}

.hero-badge {
  display: inline-flex;
  gap: 12px;
  background: rgba(255, 45, 158, 0.15);
  backdrop-filter: blur(4px);
  padding: 6px 18px;
  border-radius: 40px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 2px;
  border: 1px solid rgba(255, 45, 158, 0.5);
  margin-bottom: 20px;
}

.hero-title {
  font-family: 'Orbitron', monospace;
  font-size: 3.2rem;
  font-weight: 900;
  line-height: 1.2;
  text-transform: uppercase;
}

.hero-title .line1 {
  display: block;
  text-shadow: 0 0 20px var(--neon-cyan);
}

.hero-title .line2 {
  display: block;
  background: linear-gradient(135deg, var(--neon-pink), var(--neon-cyan), var(--neon-gold));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: 3.6rem;
}

.hero-desc {
  max-width: 480px;
  margin: 20px auto 0;
  color: #bba7c9;
  font-size: 0.9rem;
  letter-spacing: 0.3px;
}

/* Stat cards */
.stats-wrapper {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 30px;
}

.stat-card {
  background: rgba(19, 1, 31, 0.7);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 45, 158, 0.3);
  flex: 1;
  padding: 18px 8px;
  text-align: center;
  border-radius: 12px;
  transition: all 0.3s;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}

.stat-card:hover {
  border-color: var(--neon-cyan);
  transform: translateY(-3px);
  box-shadow: 0 0 20px rgba(0, 247, 255, 0.2);
}

.stat-value {
  font-family: 'Orbitron', monospace;
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--neon-pink);
}

.stat-label {
  font-size: 0.65rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--text-dim);
  margin-top: 6px;
}

/* live sessions panel */
.live-panel {
  background: rgba(19, 1, 31, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 247, 255, 0.3);
  border-radius: 20px;
  margin-bottom: 32px;
  overflow: hidden;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: rgba(0, 0, 0, 0.4);
  border-bottom: 1px solid rgba(255, 45, 158, 0.4);
}

.panel-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.8rem;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.live-tag {
  background: rgba(255, 45, 158, 0.2);
  color: var(--neon-pink);
  padding: 3px 12px;
  border-radius: 20px;
  font-size: 0.6rem;
  font-weight: bold;
}

.session-list {
  padding: 18px 20px;
  min-height: 70px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.session-chip {
  background: linear-gradient(135deg, rgba(255, 45, 158, 0.2), rgba(0, 247, 255, 0.1));
  border: 1px solid var(--neon-pink);
  border-radius: 40px;
  padding: 4px 14px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 500;
  backdrop-filter: blur(4px);
}

.empty-sessions {
  color: var(--text-dim);
  font-style: italic;
  font-size: 0.85rem;
}

/* support grid */
.support-area {
  margin-bottom: 32px;
}
.section-title {
  font-family: 'Orbitron', monospace;
  font-size: 0.8rem;
  letter-spacing: 3px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.section-title i {
  color: var(--neon-cyan);
  font-size: 1rem;
}
.section-title::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, var(--neon-pink), transparent);
}
.sup-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}
.sup-card {
  background: rgba(19, 1, 31, 0.7);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(0, 247, 255, 0.2);
  border-radius: 24px;
  padding: 18px 8px;
  text-align: center;
  text-decoration: none;
  color: var(--text-bright);
  transition: 0.2s;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.sup-card i {
  font-size: 1.8rem;
}
.sup-card span {
  font-size: 0.7rem;
  letter-spacing: 1px;
}
.sup-card.wa i { color: #25D366; }
.sup-card.ch i { color: var(--neon-cyan); }
.sup-card.gh i { color: #c951ff; }
.sup-card:hover {
  transform: translateY(-6px);
  border-color: var(--neon-pink);
  box-shadow: 0 0 25px rgba(255, 45, 158, 0.3);
}

/* pairing card */
.pairing-card {
  background: rgba(10, 2, 18, 0.7);
  backdrop-filter: blur(12px);
  border-radius: 32px;
  border: 1px solid rgba(255, 45, 158, 0.5);
  padding: 28px 24px;
  margin-bottom: 28px;
  transition: 0.3s;
  box-shadow: 0 20px 35px -15px rgba(0,0,0,0.5);
}
.card-header {
  display: flex;
  gap: 18px;
  margin-bottom: 24px;
  align-items: center;
}
.icon-hex {
  width: 54px;
  height: 54px;
  background: linear-gradient(145deg, var(--neon-pink), var(--neon-purple));
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  box-shadow: 0 0 15px var(--neon-pink);
}
.card-header h3 {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.4rem;
}
.card-header p {
  color: var(--text-dim);
  font-size: 0.75rem;
}

.input-group {
  margin-bottom: 24px;
}
.input-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  display: block;
  margin-bottom: 10px;
  color: var(--neon-cyan);
}
.phone-field {
  display: flex;
  align-items: center;
  background: #0b0212;
  border: 1px solid rgba(255, 45, 158, 0.4);
  border-radius: 60px;
  padding: 0 18px;
  transition: all 0.2s;
}
.phone-field i {
  color: var(--neon-pink);
  font-size: 1.1rem;
}
.phone-field input {
  background: transparent;
  border: none;
  padding: 16px 14px;
  width: 100%;
  color: white;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.9rem;
  outline: none;
}
.phone-field:focus-within {
  border-color: var(--neon-cyan);
  box-shadow: 0 0 12px rgba(0,247,255,0.3);
}

.btn-neon {
  width: 100%;
  background: linear-gradient(95deg, var(--neon-pink), var(--neon-purple));
  border: none;
  padding: 14px 20px;
  border-radius: 60px;
  color: white;
  font-family: 'Orbitron', monospace;
  font-weight: bold;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: 0.2s;
  box-shadow: 0 0 12px var(--neon-pink);
}

.btn-neon:hover {
  transform: scale(1.01);
  box-shadow: 0 0 22px var(--neon-pink), 0 0 35px var(--neon-cyan);
}

.messages {
  margin-top: 14px;
}
.alert-message {
  border-radius: 60px;
  padding: 10px 18px;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  gap: 12px;
}

/* code box */
.code-gem {
  margin-top: 24px;
  background: rgba(0,0,0,0.6);
  border-radius: 24px;
  border: 1px solid var(--neon-cyan);
  overflow: hidden;
  transition: 0.2s;
}
.code-header {
  background: #0a0012;
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(0,247,255,0.3);
}
.copy-glow {
  background: rgba(0, 247, 255, 0.1);
  border: none;
  padding: 5px 15px;
  border-radius: 40px;
  color: var(--neon-cyan);
  font-family: monospace;
  cursor: pointer;
  transition: 0.2s;
}
.copy-glow:hover {
  background: var(--neon-cyan);
  color: black;
}
.code-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 2.5rem;
  text-align: center;
  padding: 28px 10px;
  font-weight: 700;
  letter-spacing: 6px;
  color: var(--neon-cyan);
  text-shadow: 0 0 18px cyan;
  cursor: pointer;
}
.hint-text {
  text-align: center;
  font-size: 0.65rem;
  color: #907f9a;
  padding-bottom: 16px;
}
.hidden {
  display: none;
}

/* howto steps */
.howto-box {
  background: rgba(15, 2, 24, 0.6);
  border-radius: 28px;
  padding: 24px;
  border: 1px solid rgba(255, 45, 158, 0.3);
  margin-bottom: 30px;
}
.step-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.step-item {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}
.step-number {
  width: 32px;
  height: 32px;
  background: linear-gradient(145deg, var(--neon-pink), #b2007a);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-family: monospace;
  flex-shrink: 0;
}
.step-text {
  font-size: 0.85rem;
  line-height: 1.4;
  color: #cfc1dc;
}
.step-text strong {
  color: var(--neon-cyan);
}
code {
  background: #00000066;
  padding: 2px 8px;
  border-radius: 20px;
  font-family: monospace;
  color: var(--neon-gold);
}

footer {
  text-align: center;
  padding: 20px;
  border-top: 1px solid rgba(255,45,158,0.2);
  margin-top: 20px;
  font-size: 0.7rem;
  color: #7c5e7a;
  letter-spacing: 2px;
}
.toast-notify {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%) translateY(30px);
  background: #17001f;
  border: 1px solid var(--neon-cyan);
  padding: 12px 24px;
  border-radius: 60px;
  backdrop-filter: blur(15px);
  font-family: monospace;
  font-weight: bold;
  z-index: 1000;
  opacity: 0;
  transition: 0.2s;
  pointer-events: none;
}
.toast-notify.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

@media(max-width: 540px) {
  .hero-title .line2 { font-size: 2.4rem; }
  .hero-title { font-size: 2.2rem; }
  .stats-wrapper { gap: 8px; }
  .sup-grid { gap: 8px; }
}
</style>
</head>
<body>

<div class="cyber-grid"></div>
<canvas id="particleCanvas" class="particles-canvas"></canvas>
<div class="scan-line"></div>
<div class="corner corner-tl"></div><div class="corner corner-tr"></div>
<div class="corner corner-bl"></div><div class="corner corner-br"></div>

<div id="mainApp">
  <header>
    <div class="logo-area">
      <div class="butterfly-icon"><i class="fas fa-butterfly"></i></div>
      <div class="logo-text">SILVER <span>MD</span></div>
    </div>
    <div class="status-badge">
      <div class="blink-dot"></div>
      <span id="hdrStatus">BOT ACTIVE</span>
    </div>
  </header>

  <div class="container">
    <div class="hero-glow">
      <div class="hero-badge"><i class="fas fa-shield-alt"></i> SECURE HOSTING <i class="fas fa-bolt"></i></div>
      <div class="hero-title">
        <span class="line1">DEPLOY YOUR</span>
        <span class="line2">CHOUDHARY MD</span>
      </div>
      <p class="hero-desc">Next-gen WhatsApp bot infrastructure — lightning pairing, ultra low latency, 24/7 uptime.</p>
    </div>

    <div class="stats-wrapper">
      <div class="stat-card"><div class="stat-value" id="activeCount">0</div><div class="stat-label">LIVE BOTS</div></div>
      <div class="stat-card"><div class="stat-value">∞</div><div class="stat-label">UPTIME SLA</div></div>
      <div class="stat-card"><div class="stat-value"><i class="fas fa-link"></i></div><div class="stat-label">SYNAPSE</div></div>
    </div>

    <div class="live-panel">
      <div class="panel-header">
        <span class="panel-title"><i class="fas fa-waveform"></i> ACTIVE SESSIONS</span>
        <span class="live-tag">LIVE FEED</span>
      </div>
      <div class="session-list" id="sessionList">
        <span class="empty-sessions">✨ scanning for active instances...</span>
      </div>
    </div>

    <div class="support-area">
      <div class="section-title"><i class="fas fa-code-branch"></i> ECOSYSTEM & SUPPORT</div>
      <div class="sup-grid">
        <a href="https://chat.whatsapp.com/" target="_blank" class="sup-card wa"><i class="fab fa-whatsapp"></i><span>WHATSAPP GROUP</span></a>
        <a href="https://whatsapp.com/channel/" target="_blank" class="sup-card ch"><i class="fab fa-telegram-plane"></i><span>OFFICIAL CHANNEL</span></a>
        <a href="https://github.com/" target="_blank" class="sup-card gh"><i class="fab fa-github"></i><span>GITHUB · CHOUDHARY</span></a>
      </div>
    </div>

    <div class="pairing-card">
      <div class="card-header">
        <div class="icon-hex"><i class="fas fa-key"></i></div>
        <div><h3>PAIRING CODE</h3><p>Instant device linking</p></div>
      </div>
      <div class="input-group">
        <div class="input-label"><i class="fas fa-phone-alt"></i> WHATSAPP NUMBER (with country code)</div>
        <div class="phone-field">
          <i class="fas fa-globe-americas"></i>
          <input type="tel" id="phoneNumber" placeholder="+228 90 XX XX XX" value="+">
        </div>
      </div>
      <button class="btn-neon" id="generatePairBtn"><i class="fas fa-bolt"></i> GENERATE PAIRING CODE</button>
      <div id="waitLoader" class="messages hidden">
        <div class="alert-message" style="background:rgba(0,247,255,0.1); border:1px solid cyan;"><i class="fas fa-spinner fa-spin"></i> <span id="waitText">contacting All server...</span></div>
      </div>
      <div id="errorMsgBlock" class="messages hidden">
        <div class="alert-message" style="background:rgba(255,45,158,0.1); border:1px solid #ff2d9e;"><i class="fas fa-skull-crosswalk"></i> <span id="errorText">error</span></div>
      </div>
      
      <div id="codeReveal" class="code-gem hidden">
        <div class="code-header">
          <span><i class="fas fa-dragon"></i> PAIRING TOKEN</span>
          <button class="copy-glow" id="copyCodeBtn"><i class="fas fa-copy"></i> COPY</button>
        </div>
        <div class="code-value" id="pairCodeDisplay">------</div>
        <div class="hint-text">⚡ one-time code — expires in 5 minutes ⚡</div>
      </div>
    </div>

    <div class="howto-box">
      <div class="section-title"><i class="fas fa-cog"></i> DEPLOYMENT STEPS</div>
      <div class="step-list">
        <div class="step-item"><div class="step-number">1</div><div class="step-text"><strong>Enter your WhatsApp number</strong> with international format e.g. <code>+923084963462</code></div></div>
        <div class="step-item"><div class="step-number">2</div><div class="step-text"><strong>Hit Generate Code</strong> – wait for the system to issue an 8-digit pairing code.</div></div>
        <div class="step-item"><div class="step-number">3</div><div class="step-text"><strong>WhatsApp > Linked Devices > Link a Device</strong> and enter the code.</div></div>
        <div class="step-item"><div class="step-number">4</div><div class="step-text"><strong>Your SILVER bot goes live instantly</strong> – enjoy autonomous automation.</div></div>
      </div>
    </div>
    <footer>
      <i class="fas fa-butterfly"></i> CHOUDHARY MD · DR CHOUDHARY MD HOSTING · <span id="footerOnline">0 active</span>
    </footer>
  </div>
</div>

<div id="toastMsg" class="toast-notify">✨</div>

<script>
(() => {
  const $ = (id) => document.getElementById(id);
  const phone = $('phoneNumber'), button = $('generatePairBtn');
  const loader = $('waitLoader'), errorBlock = $('errorMsgBlock'), reveal = $('codeReveal');
  const showError = (message) => { errorBlock.classList.remove('hidden'); $('errorText').textContent = message; };
  const hideMessages = () => { errorBlock.classList.add('hidden'); reveal.classList.add('hidden'); };
  async function refreshActive() {
    try {
      const response = await fetch('/active');
      if (!response.ok) return;
      const data = await response.json();
      const sessions = Array.isArray(data.sessions) ? data.sessions : [];
      $('activeCount').textContent = String(sessions.filter(s => s.connected).length);
      $('footerOnline').textContent = `${sessions.filter(s => s.connected).length} active`;
      $('sessionList').innerHTML = sessions.length ? sessions.map(s => `<div class="session-item"><span>${String(s.number).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</span><b>${s.connected ? 'CONNECTED' : (s.pairing ? 'PAIRING' : 'RESTORING')}</b></div>`).join('') : '<span class="empty-sessions">No active sessions yet.</span>';
    } catch (_) { /* status panel is optional */ }
  }
  button.addEventListener('click', async () => {
    hideMessages();
    const number = phone.value.replace(/\D/g, '');
    if (number.length < 8 || number.length > 15) return showError('Enter a valid phone number with country code.');
    button.disabled = true; loader.classList.remove('hidden'); $('waitText').textContent = 'Generating your pairing code...';
    try {
      const response = await fetch('/api/pair', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ number }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.status === 'error') throw new Error(data.message || 'Unable to generate pairing code. Check server logs.');
      if (data.code) { $('pairCodeDisplay').textContent = data.code; reveal.classList.remove('hidden'); }
      else if (data.status === 'already_connected') throw new Error('This number is already connected.');
      else if (data.status === 'reconnecting') throw new Error('Saved session is restoring. Please wait and refresh the page.');
      else throw new Error(data.message || 'Pairing request accepted. Please try again in a few seconds.');
      refreshActive();
    } catch (error) { showError(error.message || 'Request failed.'); }
    finally { loader.classList.add('hidden'); button.disabled = false; }
  });
  $('copyCodeBtn').addEventListener('click', async () => {
    const code = $('pairCodeDisplay').textContent;
    try { await navigator.clipboard.writeText(code); $('copyCodeBtn').textContent = 'COPIED'; setTimeout(() => $('copyCodeBtn').textContent = 'COPY', 1500); }
    catch (_) { showError('Clipboard access unavailable. Select and copy the code manually.'); }
  });
  const canvas = $('particleCanvas');
  if (canvas && canvas.getContext) {
    const c = canvas.getContext('2d'); let w = 0, h = 0, particles = [];
    function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; particles = Array.from({length: 45}, () => ({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.25,r:Math.random()*1.8+.5})); }
    function draw() { c.clearRect(0,0,w,h); for (const p of particles) { p.x += p.vx; p.y += p.vy; if(p.x<0||p.x>w)p.vx*=-1; if(p.y<0||p.y>h)p.vy*=-1; c.beginPath(); c.arc(p.x,p.y,p.r,0,Math.PI*2); c.fillStyle='rgba(0,247,255,.45)'; c.fill(); } requestAnimationFrame(draw); }
    resize(); window.addEventListener('resize', resize); draw();
  }
  refreshActive(); setInterval(refreshActive, 15000);
})();
</script>
