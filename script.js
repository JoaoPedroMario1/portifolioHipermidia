const CEU = [
  { h: 0,    topo: [10, 15, 36],    base: [22, 32, 74] },
  { h: 5,    topo: [26, 34, 80],    base: [75, 74, 133] },
  { h: 6,    topo: [96, 140, 200],  base: [244, 178, 140] },
  { h: 8,    topo: [169, 212, 245], base: [253, 240, 216] },
  { h: 11,   topo: [191, 225, 250], base: [255, 255, 255] },
  { h: 14,   topo: [156, 199, 232], base: [232, 226, 207] },
  { h: 16.5, topo: [111, 156, 196], base: [217, 185, 143] },
  { h: 18.5, topo: [61, 63, 122],   base: [217, 138, 106] },
  { h: 20.5, topo: [27, 34, 80],    base: [58, 47, 99] },
  { h: 24,   topo: [10, 15, 36],    base: [22, 32, 74] },
];

function misturar(a, b, t) {
  return a.map((valor, i) => Math.round(valor + (b[i] - valor) * t));
}

function ceuNaHora(hora) {
  for (let i = 0; i < CEU.length - 1; i++) {
    const atual = CEU[i];
    const proximo = CEU[i + 1];
    if (hora >= atual.h && hora < proximo.h) {
      const t = (hora - atual.h) / (proximo.h - atual.h);
      return {
        topo: misturar(atual.topo, proximo.topo, t),
        base: misturar(atual.base, proximo.base, t),
      };
    }
  }
  return CEU[0];
}

function luminosidade([r, g, b]) {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function saudacaoDaHora(hora) {
  if (hora < 12) return "Bom dia";
  if (hora < 18) return "Boa tarde";
  return "Boa noite";
}

function formatarHora(hora) {
  const horas = Math.floor(hora);
  const minutos = Math.round((hora - horas) * 60);
  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

function posicionarAstro(hora) {
  const astro = document.getElementById("astro");
  const eDia = hora >= 6 && hora < 18;
  const horasPassadas = eDia ? hora - 6 : (hora >= 18 ? hora - 18 : hora + 6);
  const progresso = horasPassadas / 12;

  astro.classList.toggle("sol", eDia);
  astro.classList.toggle("lua", !eDia);
  astro.style.left = `${6 + progresso * 80}vw`;
  astro.style.top = `${78 - Math.sin(Math.PI * progresso) * 62}vh`;
}

function aplicarTema(hora) {
  const { topo, base } = ceuNaHora(hora);
  const raiz = document.documentElement;
  raiz.style.setProperty("--ceu-topo", `rgb(${topo.join(",")})`);
  raiz.style.setProperty("--ceu-base", `rgb(${base.join(",")})`);

  const media = (luminosidade(topo) + luminosidade(base)) / 2;
  document.body.dataset.modo = media > 0.5 ? "claro" : "escuro";

  document.getElementById("saudacao").textContent =
    `${saudacaoDaHora(hora)}, são ${formatarHora(hora)}`;

  posicionarAstro(hora);
}

const sliderHorario = document.getElementById("horario");
const textoHorario = document.getElementById("horario-texto");
const botaoReal = document.getElementById("horario-real");
let simulando = false;

function horaAtual() {
  const agora = new Date();
  return agora.getHours() + agora.getMinutes() / 60;
}

function atualizarComHoraReal() {
  const hora = horaAtual();
  sliderHorario.value = hora;
  textoHorario.textContent = formatarHora(hora);
  aplicarTema(hora);
}

sliderHorario.addEventListener("input", () => {
  simulando = true;
  const hora = Number(sliderHorario.value);
  textoHorario.textContent = formatarHora(hora);
  aplicarTema(hora);
});

botaoReal.addEventListener("click", () => {
  simulando = false;
  atualizarComHoraReal();
});

atualizarComHoraReal();

setInterval(() => {
  if (!simulando) atualizarComHoraReal();
}, 30000);

const janela = document.getElementById("ampliada");
const imagemAmpliada = janela.querySelector("img");

document.addEventListener("click", (evento) => {
  const foto = evento.target.closest(".slot img");
  if (!foto) return;
  imagemAmpliada.src = foto.src;
  imagemAmpliada.alt = foto.alt;
  janela.showModal();
});

janela.addEventListener("click", () => janela.close());