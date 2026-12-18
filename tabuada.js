const formulario = document.querySelector("#form-tabuada");
const campoNumero = document.querySelector("#numero");
const resultado = document.querySelector("#resultado");
const tituloResultado = document.querySelector("#titulo-resultado");
const listaResultados = document.querySelector("#lista-resultados");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const numero = Number(campoNumero.value);
  listaResultados.innerHTML = "";
  tituloResultado.textContent = `Tabuada do ${numero}`;

  for (let multiplicador = 1; multiplicador <= 10; multiplicador++) {
    const item = document.createElement("li");
    item.className =
      "rounded-xl bg-teal-50 px-4 py-3 text-center font-medium text-teal-900";
    item.textContent = `${numero} × ${multiplicador} = ${
      numero * multiplicador
    }`;
    listaResultados.appendChild(item);
  }

  resultado.hidden = false;
});