const botaoNao = document.getElementById("nao");
const botaoSim = document.getElementById("sim");

// ===== BOTÃO QUE FOGE =====
function moverBotao() {
  const larguraJanela = window.innerWidth - 120;
  const alturaJanela = window.innerHeight - 120;

  const novaPosicaoX = Math.random() * larguraJanela;
  const novaPosicaoY = Math.random() * alturaJanela;

  botaoNao.style.position = "absolute";
  botaoNao.style.left = novaPosicaoX + "px";
  botaoNao.style.top = novaPosicaoY + "px";
}

// PC
botaoNao.addEventListener("mouseover", moverBotao);

// CELULAR
botaoNao.addEventListener("touchstart", moverBotao);


// ===== VIBRAÇÃO NO CELULAR =====
const botaoSim = document.getElementById("sim");

botaoSim.addEventListener("touchstart", () => {
  if (navigator.vibrate) {
    navigator.vibrate([200, 80, 200]); // vibração forte pra testar
  }
});

botaoSim.addEventListener("click", () => {
  if (navigator.vibrate) {
    navigator.vibrate([200, 80, 200]);
  }
});

const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");

// salvar escolha
function salvarEscolha(valor) {
  localStorage.setItem("respostaNamoro", valor);
}

// quando clicar
botaoSim.addEventListener("click", () => salvarEscolha("SIM"));
botaoNao.addEventListener("click", () => salvarEscolha("NAO"));