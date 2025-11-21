const grid = document.getElementById('beatGrid');
const playBtn = document.getElementById('playBtn');
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

const instruments = ['kick', 'snare', 'synth']; // linhas
const steps = 8; // colunas
const pads = [];

// Cria os pads visuais
instruments.forEach(inst => {
  for (let i = 0; i < steps; i++) {
    const pad = document.createElement('div');
    pad.classList.add('pad');
    pad.dataset.instrument = inst;
    pad.dataset.step = i;
    pad.addEventListener('click', () => pad.classList.toggle('active'));
    grid.appendChild(pad);
    pads.push(pad);
  }
});

let isPlaying = false;
let currentStep = 0;
let interval;

// Frequências base para cada instrumento
const frequencies = {
  kick: 100,
  snare: 300,
  synth: 600
};

// Tocar um som simples com Web Audio
function playSound(freq) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.value = freq;

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.5);
}

// Loop principal
function playBeat() {
  if (!isPlaying) return;

  // Destaque visual do passo atual
  pads.forEach(pad => {
    const step = parseInt(pad.dataset.step);
    pad.style.opacity = (step === currentStep) ? '1' : '0.6';
  });

  // Tocar pads ativos
  instruments.forEach(inst => {
    const activePad = pads.find(p => p.dataset.instrument === inst && parseInt(p.dataset.step) === currentStep && p.classList.contains('active'));
    if (activePad) {
      playSound(frequencies[inst]);
      flashPad(activePad);
    }
  });

  // Próximo passo
  currentStep = (currentStep + 1) % steps;
}

// Efeito visual rápido no pad tocado
function flashPad(pad) {
  pad.style.transform = 'scale(1.1)';
  setTimeout(() => (pad.style.transform = ''), 100);
}

// Botão Play / Stop
playBtn.addEventListener('click', () => {
  if (!isPlaying) {
    isPlaying = true;
    currentStep = 0;
    interval = setInterval(playBeat, 300); // velocidade
    playBtn.textContent = '⏹ Stop';
  } else {
    isPlaying = false;
    clearInterval(interval);
    pads.forEach(p => (p.style.opacity = '1'));
    playBtn.textContent = '▶️ Play / Stop';
  }
});