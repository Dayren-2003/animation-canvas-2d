const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Tamaño fijo
canvas.width = 800;
canvas.height = 400;

// Fondo
const fondo = new Image();
fondo.src = "../../img/atardecer.jpg";

let arrayCircles = [];

// Clase círculo
class Circle {
    constructor(x, y, radius, dx, dy, numero, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.dx = dx;
        this.dy = dy;
        this.numero = numero;
        this.color = color;
        this.gravity = 0.5;
    }

    draw() {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "white";
        ctx.textAlign = "center";
        ctx.fillText(this.numero, this.x, this.y + 5);
    }

    update() {
        this.dy += this.gravity;

        // Rebote suelo
        if (this.y + this.radius + this.dy >= canvas.height) {
            this.dy *= -0.7;

            if (Math.abs(this.dy) < 1) {
                this.dy = 0;
            }
        }

        // Rebote paredes
        if (this.x + this.radius >= canvas.width || this.x - this.radius <= 0) {
            this.dx *= -0.7;

            if (Math.abs(this.dx) < 0.5) {
                this.dx = 0;
            }
        }

        // Detener completamente
        if (this.dy === 0 && Math.abs(this.dx) < 0.5) {
            this.dx = 0;
        }

        this.x += this.dx;
        this.y += this.dy;

        this.draw();
    }
}

// Generar pelotas
function generar() {
    arrayCircles = [];

    const posicion = document.getElementById("posicion").value;
    const cantidad = Math.max(1, document.getElementById("cantidad").value || 6);

    for (let i = 0; i < cantidad; i++) {
        let radius = 25;
        let x, y;

        switch (posicion) {
            case "arriba":
                x = Math.random() * canvas.width;
                y = 50;
                break;

            case "abajo":
                x = Math.random() * canvas.width;
                y = canvas.height - 50;
                break;

            case "izquierda":
                x = 50;
                y = Math.random() * canvas.height;
                break;

            case "derecha":
                x = canvas.width - 50;
                y = Math.random() * canvas.height;
                break;

            case "esq-izq":
                x = 50;
                y = 50;
                break;

            case "esq-der":
                x = canvas.width - 50;
                y = 50;
                break;
        }

        let dx = (Math.random() - 0.5) * 4;
        let dy = Math.random() * 2;

        let color = `hsl(${Math.random() * 360}, 80%, 50%)`;

        arrayCircles.push(
            new Circle(x, y, radius, dx, dy, i + 1, color)
        );
    }
}

// Animación
function animate() {
    requestAnimationFrame(animate);

    ctx.drawImage(fondo, 0, 0, canvas.width, canvas.height);

    arrayCircles.forEach(c => c.update());
}

// Iniciar
fondo.onload = function () {
    generar();
    animate();
};