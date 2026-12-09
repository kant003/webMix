/* ---- CONFIGURACIÓN: aquí pones tus assets ---- */
const BACK = "imagenes/back.png";

const CARDS = [
  { id: "0",  name: "El Loco",                img: "imagenes/Tarot_TheFool.png" },
  { id: "1",  name: "El Mago",                img: "imagenes/Tarot_TheMagician.png" },
  { id: "2",  name: "La Sacerdotisa",         img: "imagenes/Tarot_TheHighPriestess.png" },
  { id: "3",  name: "La Emperadora",          img: "imagenes/Tarot_TheEmpress.png" },
  { id: "4",  name: "El Emperador",           img: "imagenes/Tarot_TheEmperor.png" },
  { id: "5",  name: "El Sacerdote",           img: "imagenes/Tarot_TheHierophant.png" },
  { id: "6",  name: "Los Amantes",            img: "imagenes/Tarot_TheLovers.png" },
  { id: "7",  name: "El Carro",               img: "imagenes/Tarot_TheChariot.png" },
  { id: "8",  name: "La Fuerza",              img: "imagenes/Tarot_Strength.png" },
  { id: "9", name: "El Hermitaño",           img: "imagenes/Tarot_TheHermit.png" },
  { id: "10", name: "La Justicia",            img: "imagenes/Tarot_Justice.png" },
  { id: "11", name: "La Rueda de la Fortuna", img: "imagenes/Tarot_WheelOfFortune.png" },
  { id: "12", name: "El Colgado",             img: "imagenes/Tarot_TheHangedMan.png" },
  { id: "13", name: "La Muerte",              img: "imagenes/Tarot_Death.png" },
  { id: "14", name: "La Templanza",           img: "imagenes/Tarot_Temperance.png" },
  { id: "15", name: "El Diablo",              img: "imagenes/Tarot_TheDevil.png" },
  { id: "16", name: "La Torre",               img: "imagenes/Tarot_TheTower.png" },
  { id: "17", name: "La Estrella",            img: "imagenes/Tarot_TheStar.png" },
  { id: "18", name: "La Luna",                img: "imagenes/Tarot_TheMoon.png" },
  { id: "19", name: "El Sol",                 img: "imagenes/Tarot_TheSun.png" },
  { id: "20", name: "El Juicio",              img: "imagenes/Tarot_Judgement.png" },
  { id: "21", name: "El Mundo",               img: "imagenes/Tarot_TheWorld.png" },
];

const LEVELS = {
  minor: { pairs: 6,  cols: 4, pool: () => CARDS.slice(0, 6) },  // 6 parejas al azar entre las cartas 1-12
  major: { pairs: 12, cols: 6, pool: () => CARDS.slice(0, 12) },  // las 12 primeras, todas
  full:  { pairs: 21, cols: 7, pool: () => CARDS },               // 21 parejas entre las 22 cartas
};
let level = "minor";


const MISMATCH_DELAY = 900;

/* ---- LÓGICA ---- */
const $ = s => document.querySelector(s);
const board = $("#board");
let first = null, lock = false, moves = 0, matched = 0, totalPairs = 0, start = 0, timer = null;

const fmt = s => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Si la imagen no carga, se sustituye por el texto de respaldo
function img(src, alt, fallback) {
  const i = new Image();
  i.src = src; i.alt = alt;
  i.onerror = () => { i.replaceWith(fallback || ""); };
  return i;
}

function build() {
  clearInterval(timer); timer = null;
  first = null; lock = false; moves = 0; matched = 0;

  const { pairs, cols, pool } = LEVELS[level];
  const chosen = shuffle([...pool()]).slice(0, pairs);
  totalPairs = chosen.length;

  board.style.setProperty("--cols", cols);
  $("#moves").textContent = 0;
  $("#time").textContent = "00:00";
  $("#end").classList.remove("on");
  document.querySelectorAll("#levels button").forEach(b =>
    b.classList.toggle("active", b.dataset.level === level));
  board.innerHTML = "";

  shuffle(chosen.flatMap(c => [c, c])).forEach(c => {
    const el = document.createElement("button");
    el.className = "card";
    el.dataset.id = c.id;
    el.setAttribute("aria-label", "Carta oculta");

    const inner = document.createElement("div"); inner.className = "inner";
    const back = document.createElement("div");  back.className = "face back";
    const front = document.createElement("div"); front.className = "face front";

    back.append(img(BACK, "", ""));
    front.append(img(c.img, c.name, c.name));

    inner.append(back, front); el.append(inner);
    el.addEventListener("click", () => flip(el));
    board.append(el);
  });
}

function flip(el) {
  if (lock || el.classList.contains("up") || el.classList.contains("done")) return;

  if (!timer) {
    start = Date.now();
    timer = setInterval(() => $("#time").textContent = fmt(Math.floor((Date.now() - start) / 1000)), 250);
  }

  el.classList.add("up");
  if (!first) { first = el; return; }

  moves++; $("#moves").textContent = moves;
  const a = first; first = null;

  if (a.dataset.id === el.dataset.id) {
    a.classList.replace("up", "done");
    el.classList.replace("up", "done");
    if (++matched === totalPairs) win();
  } else {
    lock = true;
    setTimeout(() => { a.classList.remove("up"); el.classList.remove("up"); lock = false; }, MISMATCH_DELAY);
  }
}

function win() {
  clearInterval(timer); timer = null;
  const secs = Math.floor((Date.now() - start) / 1000);
  $("#end").textContent = `¡Completado! ${moves} movimientos en ${fmt(secs)}.`;
  $("#end").classList.add("on");
}

$("#restart").addEventListener("click", build);
document.querySelectorAll("#levels button").forEach(b =>
  b.addEventListener("click", () => { level = b.dataset.level; build(); }));

build();