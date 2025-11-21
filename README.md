# 🎧 Neon Beats Studio - Documentação Técnica

[![Seja um DJ Rockstar](https://img.shields.io/badge/Seja_um_DJ_Rockstar-🎧🔥-purple)](https://carlosfreires.github.io/neon-beats-studio-webpage/)

Página web estática que simula um pequeno estúdio de batidas eletrônicas - pads interativos, reprodução por Web Audio API e visual neon.

O projeto é totalmente feito em HTML + CSS + JavaScript e foi criado com o objetivo de servir como material de estudo e estimular a evolução contínua e o aprendizado colaborativo.

---

## Sumário

1. [Visão geral](#visão-geral)

2. [Estrutura do projeto](#estrutura-do-projeto)

3. [Pré-requisitos](#pré-requisitos)

4. [Clonar o repositório](#clonar-o-repositório)

5. [Executar localmente (passo a passo)](#executar-localmente-passo-a-passo)

   - [Opção A — Abrir diretamente no navegador](#opção-a---abrir-diretamente-no-navegador)

   - [Opção B — Servir com Python (rápido e universal)](#opção-b---servir-com-python-rápido-e-universal)

   - [Opção C — Servir com Node.js (`http-server`)](#opção-c---servir-com-nodejs-http-server)

   - [Opção D — VSCode Live Server (UX)](#opção-d---vscode-live-server-ux)

6. [Como usar](#como-usar)

7. [Análise aprofundada do código](#análise-aprofundada-do-código)

   - [`index.html`](#indexhtml)

   - [`styles/style.css`](#stylesstylecss)

   - [`scripts/script.js`](#scriptsscriptjs)

8. [Boas práticas, melhorias sugeridas e roadmap técnico](#boas-práticas-melhorias-sugeridas-e-roadmap-técnico)

9. [Como contribuir](#como-contribuir)

10. [Resolução de problemas comuns (troubleshooting)](#resolução-de-problemas-comuns-troubleshooting)

11. [Licença](#licença)  

---

## Visão geral

Neon Beats Studio é uma página estática pensada como um laboratório didático: gera pads dinamicamente, permite marcar passos (steps) para instrumentos virtuais e reproduz sons simples usando a Web Audio API. O foco é clareza de código, facilidade de experimentação e estética visual (tema neon).

## Estrutura do projeto

```bash
neon-beats-studio-webpage/
├── scripts/
│   └── script.js        # lógica interativa e áudio
├── styles/
│   └── style.css        # estilos visuais (tema neon)
├── index.html           # estrutura da página
└── README.md            # (este arquivo)
```

## Pré-requisitos

Não há dependências de build — é um site estático. Para melhor experiência de desenvolvimento e testes locais recomendamos:

- Navegador moderno (Chrome, Edge, Firefox, Safari).

- Git (para clonar).

- Python 3 (opcional, para servir os arquivos).

- Node.js + npm (opcional, para usar `http-server`).

- VSCode com extensão Live Server (opcional, para iterar rapidamente).

> Observação: a Web Audio API pode requerer interação do usuário para ativar áudio em alguns navegadores (política de autoplay). Veja a seção de troubleshooting abaixo.

## Clonar o repositório

Você pode clonar este repositório usando SSH ou HTTPS:

Via SSH:

```bash
git clone git@github.com:carlosfreires/neon-beats-studio-webpage.git
```

Via HTTPS:

```bash
git clone https://github.com/carlosfreires/neon-beats-studio-webpage.git
```

Acesse a pasta do projeto:

```bash
cd neon-beats-studio-webpage
```

## Executar localmente (passo a passo)

### Opção A - Abrir diretamente no navegador

1. Abra a pasta do projeto no seu gerenciador de arquivos.

2. Dê um duplo-clique em `index.html` para abrir no navegador.

   - Vantagem: mais rápido.
   - Desvantagem: alguns recursos (por exemplo, imports dinâmicos) podem exigir servidor; porém este projeto **funciona** plenamente quando executado diretamente.

### Opção B - Servir com Python (rápido e universal)

Funciona em Windows, macOS e Linux desde que o Python 3 esteja instalado.

No Linux / macOS / Windows (PowerShell):

```bash
# a partir da raiz do repositório
python -m http.server 8000
# ou, em algumas máquinas Windows:
py -m http.server 8000
```

Abra no navegador: `http://localhost:8000/`

### Opção C - Servir com Node.js (`http-server`)

Se preferir Node.js/npm:

```bash
npm install -g http-server
http-server -c-1
```

Abra no navegador no endereço exibido pelo `http-server` (por padrão `http://127.0.0.1:8080` ou `http://localhost:8080`).

### Opção D - VSCode Live Server (recomendado para desenvolvimento UX)

1. Abra a pasta no VSCode.
2. Instale a extensão "Live Server".
3. Clique em “Go Live” no canto inferior direito.
4. A página será recarregada automaticamente a cada salvamento.

## Como usar

1. Ao abrir a página você verá uma grade de pads (3 linhas × 8 colunas). Cada linha representa um instrumento (kick, snare, synth). Cada coluna é um passo (step).
2. Clique em qualquer pad para ativar/desativar o som naquele passo (estado `active`).
3. Clique no botão **Play / Stop** para iniciar/parar a reprodução. Enquanto o beat roda, a coluna atual é destacada visualmente.
4. O som é sintetizado em tempo real - ideal para prototipação. Para uso em produção considere amostras (samples) bem mixadas.

> Dica: se não ouvir som, clique primeiro em qualquer pad ou no botão Play - alguns navegadores exigem uma ação do usuário para iniciar o contexto de áudio (veja troubleshooting).

## Análise aprofundada do código

### `index.html`

- Declaração padrão `<!DOCTYPE html>` e `lang="pt-BR"`.
- Inclui `styles/style.css` e `scripts/script.js`.
- Estrutura semântica simples: um container `.studio`, um `div#beatGrid` que é preenchido dinamicamente pelo JS e um botão `#playBtn`.
- `footer` com autoria.

**Observações de design:** HTML limpo e minimalista facilita manutenção.

---

### `styles/style.css`

Pontos principais:

- Fonte `Orbitron` importada do Google Fonts (estética futurista/neon).
- Background radial escuro, tipografia branca e sombras neon para o `h1`.  
- `.grid` usa CSS Grid com `grid-template-columns: repeat(8, 80px)` e `grid-template-rows: repeat(3, 80px)` — gera 24 pads.
- `.pad` possui bordas arredondadas, transições e um estado `.active` que aplica brilho neon (gradient + box-shadow).
- Botão estilizado com radius grande e efeito `hover` que aumenta levemente.

---

### `scripts/script.js` — explicação linha a linha e arquitetura mental

**Resumo do fluxo:** ao carregar, o script cria pad elements (DOM) para cada combinação instrumento × passo, coloca listeners de clique para alternar o estado `.active`. Ao pressionar Play, inicia-se um loop (setInterval) que percorre os passos (0..7). Em cada passo, o script toca os instrumentos que têm o pad correspondente marcado como `active` usando síntese simples via OscillatorNode e GainNode da Web Audio API. Também aplica efeitos visuais (opacidade e 'flash').

**Partes-chave:**

1. Inicialização e referências DOM

```js
const grid = document.getElementById('beatGrid');
const playBtn = document.getElementById('playBtn');
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
```

- `audioCtx` instancia o contexto de áudio. Em alguns navegadores a primeira interação do usuário é necessária para ativá-lo (veja troubleshooting).

2. Modelos e estado

```js
const instruments = ['kick', 'snare', 'synth']; // linhas
const steps = 8; // colunas
const pads = [];
let isPlaying = false;
let currentStep = 0;
let interval;
```

- `instruments`: mapeia linhas do grid. Você pode expandir para mais instrumentos.
- `steps`: número de colunas; alterar muda a resolução da grade.

3. Criação dinâmica dos pads

```js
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
```

- Cada `pad` armazena `dataset.instrument` e `dataset.step` para fácil consulta.
- `pads` é um array plano contendo todos os pads, usado ao tocar/atualizar visuais.

4. Frequências base

```js
const frequencies = {
  kick: 100,
  snare: 300,
  synth: 600
};

```

- Valores simples; servem apenas para demonstração sonora. Para sons realistas, usar samples e envelopes mais complexos.

5. Função de síntese simples `playSound(freq)`

```js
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
```

- Oscillator simples tipo `sine` com envelope exponencial para simular decaimento.
- `start()` e `stop()` com tempo relativo ao `audioCtx.currentTime` para evitar cortes instantâneos.

6. Loop principal `playBeat()`

```js
function playBeat() {
  if (!isPlaying) return;

  pads.forEach(pad => {
    const step = parseInt(pad.dataset.step);
    pad.style.opacity = (step === currentStep) ? '1' : '0.6';
  });

  instruments.forEach(inst => {
    const activePad = pads.find(p => p.dataset.instrument === inst && parseInt(p.dataset.step) === currentStep && p.classList.contains('active'));
    if (activePad) {
      playSound(frequencies[inst]);
      flashPad(activePad);
    }
  });

  currentStep = (currentStep + 1) % steps;
}
```

- Atualiza destaque visual por opacidade.
- Procura pads ativos por instrumento e passo e toca som se encontrado.
- Avança o `currentStep` garantindo wrap-around com modulo.

7. Efeito visual de toque `flashPad(pad)`

```js
function flashPad(pad) {
  pad.style.transform = 'scale(1.1)';
  setTimeout(() => (pad.style.transform = ''), 100);
}
```

- Animação simples baseada em `transform`. Considere usar `requestAnimationFrame` para animações mais suaves se necessário.

8. Controle Play/Stop

```js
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
```

- `setInterval(playBeat, 300)` define o tempo entre steps (300ms).
- **Mapeamento para BPM:** se `stepsPerBeat` for o número de passos que formam um pulso (por exemplo, 2 passos = colcheia em 4/4), então:
  - `ms_por_beat = intervalo_ms * stepsPerBeat`
  - `BPM = 60000 / ms_por_beat`
  - Exemplo: `intervalo_ms = 300` e `stepsPerBeat = 2` → `ms_por_beat = 600`ms → `BPM ≈ 100`.
- Recomenda-se substituir `setInterval` por um scheduler baseado em `audioCtx.currentTime` para precisão temporal (metronome scheduling) quando for necessário precisão de áudio profissional.

---

## Boas práticas, melhorias sugeridas e roadmap técnico

**Melhorias imediatas (baixo esforço):**

- Adicionar controle de **BPM** (slider ou input) que atualize o intervalo dinamicamente.
- Adicionar controle de **volume** global e por instrumento (GainNode dedicado por instrumento).
- Tornar a grade **responsiva** (usar `grid-template-columns: repeat(auto-fit, minmax(60px, 1fr))`).
- Suportar **touch** em dispositivos móveis (evitar hover-only).
- Adicionar labels visíveis nas pads (ex.: K S Y) e títulos `aria-label`.

**Melhorias médias (média complexidade):**

- Substituir os osciladores por **samples** (kick/snare/synth) e usar `AudioBufferSourceNode` para melhor qualidade sonora.
- Implementar um **scheduler** baseado em `audioCtx.currentTime` para evitar jitter.
- Salvar/recuperar patterns via `localStorage` ou exportar JSON.
- Permitir edição por teclado (atalhos para ligar/desligar pads).

**Ponta avançada / Research-level:**

- Implementar swing, polirritmia, efeitos (reverb, delay, filtro).
- Exportar o resultado como arquivo WAV (render offline) usando `OfflineAudioContext`.
- Suporte a sincronização com MIDI externo ou relógio (MIDI Clock / Web MIDI API).

## Como contribuir

Um guia rápido e prático:

1. Fork no GitHub para sua conta.

2. Clone seu fork localmente:

```bash
git clone https://github.com/<seu-usuario>/neon-beats-studio-webpage.git
cd neon-beats-studio-webpage
```

3. Crie uma branch descritiva para sua alteração:

```bash
git checkout -b feat/ajustar-bpm
```

4. Faça alterações pequenas e com commits atômicos:

```bash
git add .
git commit -m "feat: adicionar controle de BPM"
```

5. Suba a branch para o seu fork e abra um Pull Request para o repositório original.

6. No PR descreva claramente o que fez, como testar, e inclua screenshots se for UI.

**Padrão de mensagens:** prefira mensagens curtas e diretas: `feat:`, `fix:`, `docs:`, `chore:`.  
**Revisão:** mantenha PRs pequenos e com um único objetivo para facilitar revisão.

## Resolução de problemas comuns (troubleshooting)

- **Sem som no navegador:**

muitos navegadores bloqueiam autoplay de áudio. Garanta que o usuário clique no botão Play ou em algum elemento interativo antes da síntese. Você também pode chamar `audioCtx.resume()` no primeiro clique:

```js
playBtn.addEventListener('click', async () => {
  if (audioCtx.state === 'suspended') {
    await audioCtx.resume();
  }
  // restante do controle de play/stop...
});
```

- **Lag / jitter audio:** `setInterval` não é preciso para áudio. Para projetos mais sérios, substitua por um agendador baseado em `audioCtx.currentTime` (lookahead + schedule ahead).  
- **Tamanho da tela pequena:** ajuste `grid-template-columns` para valores relativos e use `overflow` com rolagem se necessário.  
- **Problemas ao abrir `index.html` diretamente:** habilite servidor local (Python/Node) para evitar restrições de CORS ou comportamento divergente entre navegadores.

---

## Licença

Este projeto é licenciado sob a **MIT License**. Veja abaixo o texto da licença:

---

## Contato rápido

Se preferir, abra uma issue no repositório com o título `doc: sugestão de melhoria` ou `bug: descrição curta` e eu responderei o mais breve possível.
