const game = document.getElementById("game");
const car = document.getElementById("car");
const moneyText = document.getElementById("money");

const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");

const leftBtn = document.getElementById("left");
const rightBtn = document.getElementById("right");

let GAME_WIDTH = game.offsetWidth;
let CAR_WIDTH = 80;

let carX = GAME_WIDTH / 2 - CAR_WIDTH / 2;

let money = 0;
let gameStarted = false;
let gameOver = false;

let keys = {};
let enemies = [];
let coins = [];

let leftHold = false;
let rightHold = false;

/* START */
startBtn.onclick = () => {
  startScreen.style.display = "none";
  gameStarted = true;
  loop();
};

/* KEYBOARD */
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

/* MOBILE */
leftBtn.addEventListener("touchstart", () => leftHold = true);
leftBtn.addEventListener("touchend", () => leftHold = false);

rightBtn.addEventListener("touchstart", () => rightHold = true);
rightBtn.addEventListener("touchend", () => rightHold = false);

/* RESIZE */
window.addEventListener("resize", () => {
  GAME_WIDTH = game.offsetWidth;
});

/* MOVE CAR */
function moveCar() {
  if (keys["ArrowLeft"] || leftHold) carX -= 8;
  if (keys["ArrowRight"] || rightHold) carX += 8;

  if (carX < 0) carX = 0;
  if (carX > GAME_WIDTH - CAR_WIDTH) carX = GAME_WIDTH - CAR_WIDTH;

  car.style.left = carX + "px";
}

/* ENEMY */
function createEnemy() {
  const enemy = document.createElement("div");
  enemy.classList.add("enemy");

  enemy.style.left = Math.random() * (GAME_WIDTH - 80) + "px";
  enemy.style.top = "-150px";
  enemy.speed = Math.random() * 3 + 4;

  const w1 = document.createElement("div");
  const w2 = document.createElement("div");
  w1.classList.add("enemy-window", "front-window");
  w2.classList.add("enemy-window", "back-window");

  const a = document.createElement("div");
  const b = document.createElement("div");
  const c = document.createElement("div");
  const d = document.createElement("div");

  a.classList.add("enemy-wheel", "w1");
  b.classList.add("enemy-wheel", "w2");
  c.classList.add("enemy-wheel", "w3");
  d.classList.add("enemy-wheel", "w4");

  const door = document.createElement("div");
  door.classList.add("enemy-door");

  enemy.append(w1, w2, a, b, c, d, door);

  game.appendChild(enemy);
  enemies.push(enemy);
}

/* COIN */
function createCoin() {
  const coin = document.createElement("div");
  coin.classList.add("coin");
  coin.innerText = "$";

  coin.style.left = Math.random() * (GAME_WIDTH - 20) + "px";
  coin.style.top = "-20px";
  coin.speed = Math.random() * 2 + 2;

  game.appendChild(coin);
  coins.push(coin);
}

/* LOOP */
function loop() {
  if (!gameStarted) return;

  moveCar();
  moveEnemies();
  moveCoins();

  requestAnimationFrame(loop);
}

/* ENEMIES MOVE */
function moveEnemies() {
  enemies.forEach((e, i) => {
    let top = parseFloat(e.style.top);
    top += e.speed;
    e.style.top = top + "px";

    if (check(car, e)) endGame();

    if (top > 800) {
      e.remove();
      enemies.splice(i, 1);
    }
  });
}

/* COINS MOVE */
function moveCoins() {
  coins.forEach((c, i) => {
    let top = parseFloat(c.style.top);
    top += c.speed;
    c.style.top = top + "px";

    if (check(car, c)) {
      c.remove();
      coins.splice(i, 1);
      money++;
      moneyText.innerText = "Money: " + money;
    }

    if (top > 800) {
      c.remove();
      coins.splice(i, 1);
    }
  });
}

/* COLLISION */
function check(a, b) {
  const r1 = a.getBoundingClientRect();
  const r2 = b.getBoundingClientRect();

  return !(
    r1.top > r2.bottom ||
    r1.bottom < r2.top ||
    r1.left > r2.right ||
    r1.right < r2.left
  );
}

/* SPAWN */
setInterval(() => {
  if (gameStarted) createEnemy();
}, 1200);

setInterval(() => {
  if (gameStarted) createCoin();
}, 1000);

/* GAME OVER */
function endGame() {
  gameStarted = false;

  const over = document.createElement("div");
  over.style.position = "absolute";
  over.style.top = "0";
  over.style.left = "0";
  over.style.width = "100%";
  over.style.height = "100%";
  over.style.background = "rgba(0,0,0,0.8)";
  over.style.display = "flex";
  over.style.flexDirection = "column";
  over.style.alignItems = "center";
  over.style.justifyContent = "center";
  over.style.color = "white";
  over.style.fontSize = "40px";

  over.innerHTML = `
    <div>GAME OVER</div>
    <div style="font-size:25px">Money: ${money}</div>
    <button onclick="location.reload()" style="padding:10px 20px;font-size:20px;">
      Restart
    </button>
  `;

  game.appendChild(over);
}