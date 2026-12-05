const cronometroEl = document.querySelector("#cronometro");
const btnIniciar = document.querySelector("#btnIniciar");
const btnPausar = document.querySelector("#btnPausar");
const btnZerar = document.querySelector("#btnZerar");

let segundosTotais = 0;
let intervaloId = null;

function formatarTempo(totalSegundos) {
  const minutos = Math.floor(totalSegundos / 60);
  const segundos = totalSegundos % 60;

  const minFormatado = String(minutos).padStart(2, "0");
  const segFormatado = String(segundos).padStart(2, "0");

  return `${minFormatado}:${segFormatado}`;
}

function atualizarDisplay() {
  cronometroEl.textContent = formatarTempo(segundosTotais);
}

btnIniciar.addEventListener("click", () => {
  if (intervaloId !== null) return;

  intervaloId = setInterval(() => {
    segundosTotais++;
    atualizarDisplay();
  }, 1000);
});

btnPausar.addEventListener("click", () => {
  clearInterval(intervaloId);
  intervaloId = null;
});

btnZerar.addEventListener("click", () => {
  clearInterval(intervaloId);
  intervaloId = null;
  segundosTotais = 0;
  atualizarDisplay();
});
