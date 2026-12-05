const num1Input = document.querySelector("#num1");
const num2Input = document.querySelector("#num2");
const resultadoParagrafo = document.querySelector("#resultado");

const btnSomar = document.querySelector("#btnSomar");
const btnSubtrair = document.querySelector("#btnSubtrair");
const btnMultiplicar = document.querySelector("#btnMultiplicar");
const btnDividir = document.querySelector("#btnDividir");

function calcular(operador) {
  const n1 = Number(num1Input.value);
  const n2 = Number(num2Input.value);

  if (num1Input.value === "" || num2Input.value === "") {
    resultadoParagrafo.textContent = "Preencha os dois números.";
    return;
  }

  if (operador === "+") {
    resultadoParagrafo.textContent = `Resultado: ${n1 + n2}`;
  } else if (operador === "-") {
    resultadoParagrafo.textContent = `Resultado: ${n1 - n2}`;
  } else if (operador === "*") {
    resultadoParagrafo.textContent = `Resultado: ${n1 * n2}`;
  } else if (operador === "/") {
    if (n2 === 0) {
      resultadoParagrafo.textContent = "Erro: não é possível dividir por zero.";
    } else {
      resultadoParagrafo.textContent = `Resultado: ${n1 / n2}`;
    }
  }
}

btnSomar.addEventListener("click", () => calcular("+"));
btnSubtrair.addEventListener("click", () => calcular("-"));
btnMultiplicar.addEventListener("click", () => calcular("*"));
btnDividir.addEventListener("click", () => calcular("/"));
