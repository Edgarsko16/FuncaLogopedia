const status = document.querySelector("#status");
const synth = window.speechSynthesis;
const names = ["Helena", "Laura", "Pablo"];
let voices = [];
let currentSpeech;

function findVoice(name) {
  return voices.find(voice => voice.localService && voice.lang.toLowerCase() === "es-es"
    && voice.name.toLowerCase().split(/[^a-z]+/).includes(name.toLowerCase()));
}

function refreshVoices() {
  voices = synth?.getVoices() || [];
  document.querySelectorAll("[data-voice]").forEach(button => {
    button.disabled = !findVoice(button.dataset.voice);
  });
  const missing = names.filter(name => !findVoice(name));
  if (!currentSpeech) {
    status.textContent = missing.length ? `Voces no disponibles en este navegador: ${missing.join(", ")}.` : "";
  }
}

function speak(text, name) {
  const voice = findVoice(name);
  if (!voice) return;
  currentSpeech = null;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  currentSpeech = utterance;
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.rate = 0.82;
  status.textContent = `Reproduciendo con ${name}.`;
  function finish(message) {
    if (currentSpeech !== utterance) return;
    currentSpeech = null;
    status.textContent = message;
  }
  utterance.onend = () => finish(`Reproducción con ${name} terminada.`);
  utterance.onerror = () => finish(`No se pudo reproducir con ${name}.`);
  synth.speak(utterance);
}

async function loadSamples() {
  const response = await fetch("estimulos.json");
  if (!response.ok) throw new Error();
  const samples = await response.json();
  const table = document.querySelector("#samples");
  for (const [, type, text] of samples) {
    const row = table.insertRow();
    row.insertCell().textContent = type;
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = text;
    row.append(label);
    for (const name of names) {
      const button = document.createElement("button");
      button.textContent = name;
      button.dataset.voice = name;
      button.setAttribute("aria-label", `Escuchar «${text}» con ${name}`);
      button.addEventListener("click", () => speak(text, name));
      row.insertCell().append(button);
    }
  }
  refreshVoices();
}

synth?.addEventListener("voiceschanged", refreshVoices);
window.addEventListener("focus", refreshVoices);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) return;
  currentSpeech = null;
  synth?.cancel();
  status.textContent = "";
});
loadSamples().catch(() => { status.textContent = "Abre esta página desde el servidor local del repositorio."; });
