const formulario = document.querySelector("#formulario");

const nomeInput = document.querySelector("#nome");
const emailInput = document.querySelector("#email");
const idadeInput = document.querySelector("#idade");

const erroNome = document.querySelector("#erroNome");
const erroEmail = document.querySelector("#erroEmail");
const erroIdade = document.querySelector("#erroIdade");
const statusEnvio = document.querySelector("#statusEnvio");

formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  statusEnvio.textContent = "";

  const nome = nomeInput.value.trim();
  const email = emailInput.value.trim();
  const idadeTexto = idadeInput.value.trim();
  const idade = Number(idadeTexto);

  let formularioValido = true;

  // Validação do Nome (mínimo 3 caracteres)
  if (nome.length >= 3) {
    nomeInput.classList.remove("erro");
    erroNome.textContent = "";
  } else {
    nomeInput.classList.add("erro");
    erroNome.textContent = "O nome deve ter pelo menos 3 caracteres.";
    formularioValido = false;
  }

  // Validação do E-mail (deve conter @)
  if (email.includes("@")) {
    emailInput.classList.remove("erro");
    erroEmail.textContent = "";
  } else {
    emailInput.classList.add("erro");
    erroEmail.textContent = "O e-mail deve conter '@'.";
    formularioValido = false;
  }

  // Validação da Idade (número entre 18 e 120)
  if (idadeTexto !== "" && !Number.isNaN(idade) && idade >= 18 && idade <= 120) {
    idadeInput.classList.remove("erro");
    erroIdade.textContent = "";
  } else {
    idadeInput.classList.add("erro");
    erroIdade.textContent = "A idade deve ser um número entre 18 e 120.";
    formularioValido = false;
  }

  if (formularioValido) {
    statusEnvio.textContent = "Formulário enviado com sucesso!";
    formulario.reset();
  }
});
