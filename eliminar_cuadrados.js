// Obtiene el elemento <canvas> del HTML para poder dibujar en él.
const canvas = document.getElementById('gameCanvas');
// Obtiene el "contexto" 2D del canvas, que es la herramienta que nos permite dibujar.
const ctx = canvas.getContext('2d');

// --- Configuración del Jugador ---
// Define un objeto para el jugador con todas sus propiedades.
const player = {
    x: canvas.width / 2 - 25, // Posición inicial en X (centrado).
    y: canvas.height - 60,    // Posición inicial en Y (cerca del borde inferior).
    width: 50,                // Ancho de la nave del jugador.
    height: 10,               // Alto de la nave del jugador.
    color: '#0f0',            // Color verde brillante.
    speed: 5                  // Píxeles que se mueve por fotograma.
};

// --- Configuración de las Balas ---
const bullets = []; // Un array para almacenar todas las balas en pantalla.
const bulletSpeed = 7; // Píxeles que se mueven las balas por fotograma.

// --- Configuración de los Aliens ---
const aliens = []; // Un array para almacenar todos los aliens.
const alienRows = 5; // Número de filas de aliens.
const alienCols = 10; // Número de columnas de aliens.
const alienWidth = 40; // Ancho de cada alien.
const alienHeight = 20; // Alto de cada alien.
const alienPadding = 10; // Espacio entre aliens.
const alienOffsetTop = 30; // Margen superior para la formación de aliens.
const alienOffsetLeft = 30; // Margen izquierdo para la formación de aliens.
let alienDirection = 1; // Dirección del movimiento de los aliens (1 para derecha, -1 para izquierda).
const alienSpeed = 0.5; // Velocidad de movimiento de los aliens.

// Bucle para crear la parrilla de aliens.
for (let c = 0; c < alienCols; c++) { // Itera por cada columna.
    for (let r = 0; r < alienRows; r++) { // Itera por cada fila.
        // Añade un nuevo objeto de alien al array 'aliens'.
        aliens.push({
            x: c * (alienWidth + alienPadding) + alienOffsetLeft, // Calcula la posición X.
            y: r * (alienHeight + alienPadding) + alienOffsetTop, // Calcula la posición Y.
            width: alienWidth,   // Ancho del alien.
            height: alienHeight, // Alto del alien.
            color: '#f00'        // Color rojo.
        });
    }
}

// --- Controles del Teclado y Ratón ---
let rightPressed = false; // ¿Está pulsada la flecha derecha?
let leftPressed = false;  // ¿Está pulsada la flecha izquierda?

// Función para disparar una bala.
function shoot() {
    bullets.push({
        x: player.x + player.width / 2 - 2.5, // Posición X (centro de la nave).
        y: player.y,                          // Posición Y (misma que la nave).
        width: 5,                             // Ancho de la bala.
        height: 10,                           // Alto de la bala.
        color: '#0f0'                         // Color verde.
    });
}

// Añade "escuchadores" de eventos para cuando se pulsa o se suelta una tecla.
document.addEventListener('keydown', keyDownHandler);
document.addEventListener('keyup', keyUpHandler);
// Añade un "escuchador" de evento para el clic del ratón en el canvas.
canvas.addEventListener('click', shoot);

// Se ejecuta cuando se PULSA una tecla.
function keyDownHandler(e) {
    if (e.key === 'Right' || e.key === 'ArrowRight') { // Si es la flecha derecha...
        rightPressed = true;
    } else if (e.key === 'Left' || e.key === 'ArrowLeft') { // Si es la flecha izquierda...
        leftPressed = true;
    } else if (e.key === ' ' || e.key === 'Spacebar') { // Si es la barra espaciadora...
        // ...dispara una bala.
        shoot();
    }
}

// Se ejecuta cuando se SUELTA una tecla.
function keyUpHandler(e) {
    if (e.key === 'Right' || e.key === 'ArrowRight') { // Si es la flecha derecha...
        rightPressed = false;
    } else if (e.key === 'Left' || e.key === 'ArrowLeft') { // Si es la flecha izquierda...
        leftPressed = false;
    }
}

// --- Funciones de Dibujado ---

// Dibuja la nave del jugador.
function drawPlayer() {
    ctx.beginPath(); // Comienza una nueva ruta de dibujo.
    ctx.rect(player.x, player.y, player.width, player.height); // Define un rectángulo con las propiedades del jugador.
    ctx.fillStyle = player.color; // Establece el color de relleno.
    ctx.fill(); // Rellena el rectángulo.
    ctx.closePath(); // Cierra la ruta de dibujo.
}

// Dibuja y mueve todas las balas.
function drawBullets() {
    // Itera sobre cada bala en el array 'bullets'.
    bullets.forEach((bullet, index) => {
        ctx.beginPath();
        ctx.rect(bullet.x, bullet.y, bullet.width, bullet.height); // Dibuja el rectángulo de la bala.
        ctx.fillStyle = bullet.color;
        ctx.fill();
        ctx.closePath();

        // Mueve la bala hacia arriba en cada fotograma.
        bullet.y -= bulletSpeed;

        // Si una bala se sale de la pantalla por arriba...
        if (bullet.y < 0) {
            // ...la elimina del array para no gastar memoria.
            bullets.splice(index, 1);
        }
    });
}

// Dibuja todos los aliens.
function drawAliens() {
    // Itera sobre cada alien en el array 'aliens' y lo dibuja.
    aliens.forEach(alien => {
        ctx.beginPath();
        ctx.rect(alien.x, alien.y, alien.width, alien.height);
        ctx.fillStyle = alien.color;
        ctx.fill();
        ctx.closePath();
    });
}

// --- Funciones de Lógica del Juego ---

// Mueve al jugador según las teclas pulsadas.
function movePlayer() {
    if (rightPressed && player.x < canvas.width - player.width) { // Si se pulsa derecha y no se ha llegado al borde...
        player.x += player.speed; // ...mueve a la derecha.
    } else if (leftPressed && player.x > 0) { // Si se pulsa izquierda y no se ha llegado al borde...
        player.x -= player.speed; // ...mueve a la izquierda.
    }
}

// Mueve a todos los aliens.
function moveAliens() {
    let changeDirection = false; // Una bandera para saber si hay que cambiar de dirección.
    aliens.forEach(alien => {
        // Mueve cada alien en la dirección actual.
        alien.x += alienSpeed * alienDirection;
        // Si un alien toca uno de los bordes laterales...
        if (alien.x + alien.width > canvas.width || alien.x < 0) {
            changeDirection = true; // ...marca que hay que cambiar de dirección.
        }
    });

    // Si se marcó que hay que cambiar de dirección...
    if (changeDirection) {
        alienDirection *= -1; // ...invierte la dirección (de 1 a -1, o de -1 a 1).
        // Y baja a todos los aliens una fila.
        aliens.forEach(alien => {
            alien.y += alienHeight;
        });
    }
}

// Detecta colisiones entre balas y aliens, y entre aliens y jugador.
function collisionDetection() {
    // Itera por cada bala.
    bullets.forEach((bullet, bIndex) => {
        // Itera por cada alien.
        aliens.forEach((alien, aIndex) => {
            // Comprueba si las coordenadas de la bala y el alien se solapan.
            if (
                bullet.x > alien.x &&
                bullet.x < alien.x + alien.width &&
                bullet.y > alien.y &&
                bullet.y < alien.y + alien.height
            ) {
                // Si hay colisión, elimina el alien y la bala de sus respectivos arrays.
                aliens.splice(aIndex, 1);
                bullets.splice(bIndex, 1);
            }
        });
    });

    // Itera por cada alien para ver si choca con el jugador.
    aliens.forEach(alien => {
        // Comprueba si las coordenadas del alien y el jugador se solapan.
        if (
            player.x < alien.x + alien.width &&
            player.x + player.width > alien.x &&
            player.y < alien.y + alien.height &&
            player.y + player.height > alien.y
        ) {
            // Si hay colisión, termina el juego.
            gameOver();
        }
    });
}

// Función que se llama cuando el jugador pierde.
function gameOver() {
    alert('Game Over'); // Muestra un mensaje.
    document.location.reload(); // Recarga la página para reiniciar.
}

// Comprueba si el jugador ha ganado.
function checkWin() {
    // Si no quedan aliens en el array...
    if (aliens.length === 0) {
        alert('You Win!'); // ...el jugador gana.
        document.location.reload(); // Recarga para reiniciar.
    }
}

// --- Bucle Principal del Juego ---

// La función 'draw' es el corazón del juego, se ejecuta en cada fotograma.
function draw() {
    // Limpia todo el canvas para poder dibujar el nuevo fotograma.
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Dibuja al jugador.
    drawPlayer();
    // Dibuja las balas.
    drawBullets();
    // Dibuja a los aliens.
    drawAliens();
    // Mueve al jugador.
    movePlayer();
    // Mueve a los aliens.
    moveAliens();
    // Comprueba las colisiones.
    collisionDetection();
    // Comprueba si se ha ganado.
    checkWin();
    // Pide al navegador que vuelva a ejecutar la función 'draw' en el próximo fotograma.
    // Esto crea un bucle infinito que anima el juego.
    requestAnimationFrame(draw);
}

// Inicia el bucle del juego llamando a 'draw' por primera vez.
draw();
