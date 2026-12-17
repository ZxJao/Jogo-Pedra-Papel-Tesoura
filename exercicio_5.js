const btnPedra = document.getElementById(`btnPedra`);
const btnPapel = document.getElementById(`btnPapel`);
const btnTesoura = document.getElementById(`btnTesoura`);
const btnJogar = document.getElementById(`btnJogar`);
const divResultado = document.getElementById(`resultado`);
const mensagemResultado = document.getElementById(`mensagemResultado`);
const detalhesResultado = document.getElementById(`detalhesResultado`);
const suaJogada = document.getElementById(`suaJogada`);
const jogadaComputador = document.getElementById(`jogadaComputador`);
const vitoriasJogador = document.getElementById(`vitoriasJogador`);
const vitoriasComputador = document.getElementById(`vitoriasComputador`);
const empates = document.getElementById(`empates`);

let minhaEscolha = null;
let vitoriasPlayer = 0;
let vitoriasPC = 0;
let totalEmpates = 0;
const botoes = [btnPedra, btnPapel, btnTesoura];

function selecionarOpcao(opcao) {
  for (let i = 0; i < botoes.length; i++) {
    botoes[i].classList.remove(`selecionado`);
  }
  if (opcao === `pedra`) {
    btnPedra.classList.add(`selecionado`);
  } else if (opcao === `papel`) {
    btnPapel.classList.add(`selecionado`);
  } else if (opcao === `tesoura`) {
    btnTesoura.classList.add(`selecionado`);
  } else {
    return alert(`opcao Invalida`);
  }
  btnJogar.disabled = false;
  minhaEscolha = opcao;
}

function gerarJogadaComputador() {
  const numero = Math.floor(Math.random() * 3);

  if (numero === 0) {
    return `pedra`;
  } else if (numero === 1) {
    return `papel`;
  } else if (numero === 2) {
    return `tesoura`;
  } else {
    return alert(`numero Invalido`);
  }
}

function determinarVencedor(sua, computador) {
  if (sua === computador) {
    return `empate`;
  }

  const vitoriaUsuario =
    (sua === "pedra" && computador === "tesoura") ||
    (sua === "papel" && computador === "pedra") ||
    (sua === "tesoura" && computador === "papel");

  return vitoriaUsuario ? "voce venceu" : "computador venceu";
}

function jogar() {
  const jogadaPC = gerarJogadaComputador();
  const vencedor = determinarVencedor(minhaEscolha, jogadaPC);

  if (vencedor === `voce venceu`) {
    vitoriasPlayer++;
  } else if (vencedor === `computador venceu`) {
    vitoriasPC++;
  } else if (vencedor === `empate`) {
    totalEmpates++;
  }

  mostrarResultado(vencedor, minhaEscolha, jogadaPC);
  atualizarPlacar();

  minhaEscolha = null;
  btnJogar.disabled = true;
  botoes.forEach((btn) => btn.classList.remove("selecionado"));
}

function mostrarResultado(vencedor, suaJogada, jogadaPC) {
  document.getElementById(`suaJogada`).innerText =
    converterParaEmoji(suaJogada);
  document.getElementById(`jogadaComputador`).innerText =
    converterParaEmoji(jogadaPC);
  divResultado.style.display = `block`;

  if (vencedor === `voce venceu`) {
    divResultado.className = `resultado ativo vitoria`;
    mensagemResultado.innerText = `voce venceu!`;
    divResultado.style.backgroundColor = `#d4edda`;
    detalhesResultado.innerText = `${suaJogada} vence ${jogadaPC}`;
  } else if (vencedor === `computador venceu`) {
    divResultado.className = `resultado ativo derrota`;
    mensagemResultado.innerText = `computador venceu!`;
    divResultado.style.backgroundColor = `#f8d7da`;
    detalhesResultado.innerText = `${jogadaPC} vence ${suaJogada}`;
  } else if (vencedor === `empate`) {
    divResultado.className = `resultado ativo empate`;
    mensagemResultado.innerText = `empate!`;
    divResultado.style.backgroundColor = `#fff3cd`;
    detalhesResultado.innerText = `Ambos escolheram ${suaJogada}`;
  }
}

function atualizarPlacar() {
  empates.innerText = totalEmpates;
  vitoriasJogador.innerText = vitoriasPlayer;
  vitoriasComputador.innerText = vitoriasPC;
}

function resetarJogo() {
  vitoriasPlayer = 0;
  vitoriasPC = 0;
  totalEmpates = 0;
  minhaEscolha = null;
  btnJogar.disabled = true;
  atualizarPlacar();
  divResultado.style.display = `none`;
  botoes.forEach((btn) => btn.classList.remove("selecionado"));
}

function converterParaEmoji(jogada) {
  if (jogada === `pedra`) {
    return `✊`;
  } else if (jogada === `papel`) {
    return `✋`;
  } else if (jogada === `tesoura`) {
    return `✌️`;
  } else {
    return alert(`jogada Invalida`);
  }
}

btnPedra.addEventListener("click", () => selecionarOpcao("pedra"));
btnPapel.addEventListener("click", () => selecionarOpcao("papel"));
btnTesoura.addEventListener("click", () => selecionarOpcao("tesoura"));
btnJogar.addEventListener("click", jogar);
