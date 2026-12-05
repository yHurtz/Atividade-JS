const numeroInput = document.querySelector("#numeroInput");
const btnVerificar = document.querySelector("#btnVerificar");
const resposta = document.querySelector("#resposta");

btnVerificar.addEventListener("click", () => {
  if (numeroInput.value.trim() === "") {
    resposta.textContent = "Digite um número primeiro.";
    return;
  }

  const numero = Number(numeroInput.value);

  if (numero % 2 === 0) {
    resposta.textContent = "Número par";
  } else {
    resposta.textContent = "Número ímpar";
  }
});
