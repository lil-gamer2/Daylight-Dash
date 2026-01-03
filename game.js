kaplay({
    width: 700,
    height: 700,
    background: "#87CEEB"
});

const timerText = add([
    text("Time: 12", { size: 24 }),
    pos(500, 20),
    color(255, 255, 255),
]);

loop(1, () => {

    if (gameOver || won) return;

    timeLeft--;
    timerText.text = "Time: " + timeLeft;

    if (timeLeft <= 0) {
        endGame();
    }
});

let showSun = true;
let gameOver = false;
let timeLeft = 12;
let won = false;
const finishLine = 650;

const sky = add([
    rect(700, 700),
    pos(350, 350),
    color(135, 206, 235),
    z(-100),
    anchor("center"),
]);

const sun = add([
    circle(40),
    pos(120, 120),
    color(255, 255, 0),
]);

const crescentBack = add([
    circle(80),
    pos(500, 120),
    color(180, 180, 180),
]);

const crescentCut = add([
    circle(73),
    pos(535, 120),
    color(90, 0, 120),
]);

crescentBack.hidden = true;
crescentCut.hidden = true;

loop(5, () => {
    if (gameOver) return;

    showSun = !showSun;

    if (showSun) {
        sun.hidden = false;
        crescentBack.hidden = true;
        crescentCut.hidden = true;

        sky.hidden = false;
        sky.color = rgb(135, 206, 235);
        setBackground(rgb(135, 206, 235));
    } else {
        sun.hidden = true;
        crescentBack.hidden = false;
        crescentCut.hidden = false;

        sky.hidden = true;
        setBackground(rgb(90, 0, 120));
    }
});

const RAY_COUNT = 10;
let rayDistance = 80;
let moveAround = 0;

for (let i = 0; i < RAY_COUNT; i++) {

    const ray = add([
        pos(0, 0),
        polygon([
            vec2(0, 20),
            vec2(15, -20),
            vec2(-15, -20),
        ]),
        color(255, 255, 0),
        {
            startAngle: (i / RAY_COUNT) * 360,
        }
    ]);

    ray.onUpdate(() => {
        if (!sun.hidden) {
            const ang = (moveAround + ray.startAngle) * Math.PI / 180;
            ray.pos.x = sun.pos.x + Math.cos(ang) * rayDistance;
            ray.pos.y = sun.pos.y + Math.sin(ang) * rayDistance;

            ray.angle = ray.startAngle + 90;
            ray.hidden = false;
        } else {
            ray.hidden = true;
        }
    });
}

onUpdate(() => {
    moveAround += 20 * dt();
    if (gameOver || won) return;

    if (car.pos.x >= finishLine) {
        winGame();
    }
});

add([
    rect(700, 220),
    pos(0, 540),
    color(80, 80, 80)
]);

add([ rect(50, 20), pos(10,  600), color(255, 255, 0) ]);
add([ rect(50, 20), pos(100, 600), color(255, 255, 0) ]);
add([ rect(50, 20), pos(190, 600), color(255, 255, 0) ]);
add([ rect(50, 20), pos(280, 600), color(255, 255, 0) ]);
add([ rect(50, 20), pos(370, 600), color(255, 255, 0) ]);
add([ rect(50, 20), pos(460, 600), color(255, 255, 0) ]);
add([ rect(50, 20), pos(550, 600), color(255, 255, 0) ]);
add([ rect(50, 20), pos(640, 600), color(255, 255, 0) ]);

const car = add([
    pos(200, 610),
]);

car.add([
    polygon([
        vec2(-35, 0),
        vec2(35, 0),
        vec2(30, -10),
        vec2(20, -20),
        vec2(10, -28),
        vec2(0,  -30),
        vec2(-10, -28),
        vec2(-20, -20),
        vec2(-30, -10),
    ]),
    color(0, 0, 128),
]);

car.add([
    pos(-20, 10),
    circle(7),
    color(0, 0, 0),
]);

car.add([
    pos(20, 10),
    circle(7),
    color(0, 0, 0),
]);

function endGame() {

    if (gameOver) return;
    gameOver = true;

    add([
        rect(700, 700),
        pos(350, 350),
        color(0, 0, 0),
        opacity(0.8),
        z(100),
        anchor("center"),
    ]);

    add([
        text("GAME OVER", { size: 48 }),
        pos(350, 300),
        anchor("center"),
        color(255, 0, 0),
        z(101),
    ]);

    add([
        text("Press SPACE to try again", { size: 22 }),
        pos(350, 360),
        anchor("center"),
        color(255, 255, 255),
        z(101),
    ]);
}

onKeyPress("space", () => {
    if (gameOver || won) {
        location.reload();
    }
});

onKeyDown("left", () => {
    if (gameOver) return;

    if (!showSun) {
        endGame();
        return;
    }

    car.pos.x -= 3;
});

onKeyDown("right", () => {
    if (gameOver) return;

    if (!showSun) {
        endGame();
        return;
    }

    car.pos.x += 3;
});

function winGame() {

    if (won) return;
    won = true;

    add([
        rect(700, 700),
        pos(350, 350),
        color(0, 0, 0),
        opacity(0.7),
        z(20),
        anchor("center"),
    ]);

    add([
        text("YOU WIN!", { size: 36 }),
        pos(350, 300),
        anchor("center"),
        color(0, 255, 0),
        z(21),
    ]);

    add([
        text("Press SPACE to play again", { size: 24 }),
        pos(350, 360),
        anchor("center"),
        color(255, 255, 255),
        z(21),
    ]);
}
