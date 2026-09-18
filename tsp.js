// ============================================
// CASO 1 — Ruta óptima del dron (TSP)
// ============================================


// ============================================
// SECCIÓN COMPARTIDA
// (usada por AMBOS modos — no debe duplicarse ni modificarse
// por separado en cada modo, para que la comparación sea justa)
// ============================================

// Puntos fijos del mapa. El punto 0 es la "Base": el dron
// siempre sale y regresa aquí.
const POINTS = [
  { x: 320, y: 40,  label: 'Base' },
  { x: 80,  y: 140, label: 'A' },
  { x: 560, y: 110, label: 'B' },
  { x: 140, y: 330, label: 'C' },
  { x: 520, y: 320, label: 'D' },
];

const canvas = document.getElementById('tsp-canvas');
const ctx = canvas.getContext('2d');

// Distancia euclidiana entre dos puntos.
function distance(p1, p2) {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  return Math.sqrt(dx * dx + dy * dy);
}

// Distancia total de una ruta completa (incluye el regreso a la Base).
function routeDistance(route) {
  let total = 0;
  for (let i = 0; i < route.length - 1; i++) {
    total += distance(POINTS[route[i]], POINTS[route[i + 1]]);
  }
  return total;
}

// Genera todas las permutaciones posibles de un arreglo de índices.
function permutations(arr) {
  if (arr.length <= 1) return [arr];
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const perm of permutations(rest)) {
      result.push([arr[i], ...perm]);
    }
  }
  return result;
}

// Las 24 rutas posibles (4! porque la Base siempre es inicio y fin).
const ALL_ROUTES = permutations([1, 2, 3, 4]).map(perm => [0, ...perm, 0]);

// Dibuja los 5 puntos con su etiqueta (sin ninguna ruta encima).
function drawPoints() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  POINTS.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, i === 0 ? 8 : 6, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? '#f2a65a' : '#e9edf5';
    ctx.fill();

    ctx.font = '13px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#7c8aae';
    ctx.fillText(p.label, p.x + 10, p.y - 10);
  });
}

// Dibuja una ruta conectando los puntos en orden.
// color/opacity permiten diferenciar "probando" vs "resaltada".
function drawRoute(route, color, opacity = 1) {
  ctx.beginPath();
  route.forEach((idx, i) => {
    const p = POINTS[idx];
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.strokeStyle = color;
  ctx.globalAlpha = opacity;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.globalAlpha = 1;
}


// ============================================
// SECCIÓN MODO CLÁSICO
// ⚠️ A RELLENAR POR TU COMPAÑERO.
// Puede usar POINTS, distance(), routeDistance(), ALL_ROUTES,
// drawPoints() y drawRoute() de la sección compartida de arriba.
// Sugerencia de lo que debe hacer (según la actividad):
//   1. Recorrer ALL_ROUTES una por una (fuerza bruta).
//   2. Dibujar cada ruta al probarla (drawRoute).
//   3. Llevar un contador de "rutas evaluadas".
//   4. Al terminar, resaltar la ruta más corta encontrada.
// ============================================

// ============================================
// SECCIÓN MODO CLÁSICO
// ============================================

// Estado del modo clásico
let classicIndex = 0;
let classicBestRoute = null;
let classicBestDistance = Infinity;
let classicTimer = null;

// Referencias al HTML
const cStatRoutes = document.getElementById('c-stat-routes');
const cStatDistance = document.getElementById('c-stat-distance');
const cResultMsg = document.getElementById('classic-result');
const cBtnStart = document.getElementById('c-btn-start');
const cBtnStep = document.getElementById('c-btn-step');
const cBtnReset = document.getElementById('c-btn-reset');


// Actualiza las estadísticas del modo clásico
function updateClassicStats() {

    cStatRoutes.textContent =
        `${classicIndex} / ${ALL_ROUTES.length}`;

    if (classicBestRoute !== null) {

        cStatDistance.textContent =
            `${classicBestDistance.toFixed(1)} px`;

    } else {

        cStatDistance.textContent = '—';

    }
}


// Ejecuta una ruta
function classicStep() {

    // Si ya se revisaron las 24 rutas,
    // termina el algoritmo.
    if (classicIndex >= ALL_ROUTES.length) {

        stopClassic();

        return;
    }


    // Obtener la ruta actual
    const route = ALL_ROUTES[classicIndex];


    // Calcular su distancia
    const currentDistance =
        routeDistance(route);


    // Dibujar los puntos
    drawPoints();


    // Dibujar la ruta que estamos probando
    drawRoute(
        route,
        '#f2a65a',
        0.35
    );


    // Comprobar si esta ruta es la mejor
    if (currentDistance < classicBestDistance) {

        classicBestDistance =
            currentDistance;

        classicBestRoute =
            [...route];

    }


    // Aumentar contador
    classicIndex++;


    // Actualizar estadísticas
    updateClassicStats();


    // Dibujar nuevamente la mejor ruta encontrada
    if (classicBestRoute !== null) {

        drawRoute(
            classicBestRoute,
            '#f2a65a',
            1
        );

    }


    // Si ya terminó de revisar las 24
    if (classicIndex >= ALL_ROUTES.length) {

        stopClassic();


        drawPoints();


        drawRoute(
            classicBestRoute,
            '#f2a65a',
            1
        );


        cResultMsg.textContent =
            `Ruta óptima: ${classicBestRoute.join(' → ')} | ` +
            `Distancia: ${classicBestDistance.toFixed(1)} px`;
    }
}


// Inicia la ejecución automática
function startClassic() {

    if (classicTimer !== null) {
        return;
    }


    if (classicIndex >= ALL_ROUTES.length) {
        return;
    }


    cBtnStart.textContent =
        '⏸ Pausar';


    classicTimer =
        setInterval(
            classicStep,
            400
        );
}


// Detiene la ejecución automática
function stopClassic() {

    clearInterval(classicTimer);

    classicTimer = null;

    cBtnStart.textContent =
        '▶ Ejecutar';
}


// ============================================
// BOTÓN EJECUTAR
// ============================================

cBtnStart.addEventListener(
    'click',
    () => {

        if (classicTimer !== null) {

            stopClassic();

        } else {

            startClassic();

        }

    }
);


// ============================================
// BOTÓN PASO A PASO
// ============================================

cBtnStep.addEventListener(
    'click',
    () => {

        stopClassic();

        classicStep();

    }
);


// ============================================
// BOTÓN REINICIAR
// ============================================

cBtnReset.addEventListener(
    'click',
    () => {

        stopClassic();


        classicIndex = 0;

        classicBestRoute = null;

        classicBestDistance = Infinity;


        cResultMsg.textContent = '';


        updateClassicStats();


        drawPoints();

    }
);


// Estado inicial
updateClassicStats();


// ============================================
// SECCIÓN MODO CUÁNTICO
// Mecanismo A — Amplificación de probabilidad.
// A diferencia del modo clásico, aquí NO se prueba una ruta a la vez:
// las 24 rutas "existen a la vez" como probabilidades, y en cada
// iteración se inclina la balanza hacia la más corta.
// ============================================

// Cuál ruta es realmente la más corta (el "oráculo" que el mecanismo
// va a ir favoreciendo poco a poco). Esto se calcula una sola vez al
// cargar, igual que en el modo clásico se termina descubriendo.
function computeBestRouteIndex() {
  let bestIdx = 0;
  let bestDist = Infinity;
  ALL_ROUTES.forEach((route, idx) => {
    const d = routeDistance(route);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

const QUANTUM_BEST_INDEX = computeBestRouteIndex();

// Estado cuántico: un arreglo de 24 probabilidades, una por ruta.
// Arranca uniforme: cada ruta tiene la misma probabilidad (1/24).
let quantumProbs = new Array(ALL_ROUTES.length).fill(1 / ALL_ROUTES.length);
let quantumIterations = 0;
let quantumMeasured = false;
let quantumPlayTimer = null;

// Referencias a los elementos de la interfaz del panel cuántico.
const qStatIter = document.getElementById('q-stat-iter');
const qStatProb = document.getElementById('q-stat-prob');
const qStatState = document.getElementById('q-stat-state');
const qResultMsg = document.getElementById('quantum-result');
const qBtnPlay = document.getElementById('q-btn-play');
const qBtnStep = document.getElementById('q-btn-step');
const qBtnMeasure = document.getElementById('q-btn-measure');
const qBtnReset = document.getElementById('q-btn-reset');

// Dibuja las 24 rutas SUPERPUESTAS al mismo tiempo (a diferencia del
// modo clásico, que dibuja una sola). La opacidad de cada una refleja
// su probabilidad actual: al inicio todas iguales, y con cada
// iteración las "malas" se van desvaneciendo.
function drawQuantumSuperposition() {
  drawPoints();
  ALL_ROUTES.forEach((route, idx) => {
    // Multiplicamos por el número de rutas para que, cuando todas
    // valen 1/24, la opacidad inicial sea 1 (visibles con fuerza pareja).
    const opacity = Math.min(1, quantumProbs[idx] * ALL_ROUTES.length);
    drawRoute(route, '#4fe3c1', opacity);
  });
}

// Un "paso" del Mecanismo A:
// sube la probabilidad de la ruta correcta, baja la de las demás,
// y renormaliza para que la suma total siga siendo 1 (sigue siendo
// una distribución de probabilidad válida).
function quantumAmplifyStep() {
  const BOOST = 1.25; // qué tanto crece la ruta correcta
  const DAMP = 0.85;  // qué tanto se apaga cada una de las demás

  quantumProbs = quantumProbs.map((p, idx) =>
    idx === QUANTUM_BEST_INDEX ? p * BOOST : p * DAMP
  );

  const sum = quantumProbs.reduce((a, b) => a + b, 0);
  quantumProbs = quantumProbs.map(p => p / sum); // renormalizar

  quantumIterations++;
  updateQuantumStats();
  drawQuantumSuperposition();

  // Si ya está muy inclinada la balanza, dejamos de amplificar solo:
  // no tiene caso seguir iterando cuando ya casi es 100% una ruta.
  if (quantumProbs[QUANTUM_BEST_INDEX] > 0.995) {
    stopQuantumPlaying();
  }
}

function updateQuantumStats() {
  qStatIter.textContent = quantumIterations;
  qStatProb.textContent = (quantumProbs[QUANTUM_BEST_INDEX] * 100).toFixed(1) + '%';
}

// La MEDICIÓN: paso explícito y separado de la amplificación.
// No se elige "a fuerzas" la de mayor probabilidad — se hace un
// sorteo ponderado por las probabilidades actuales. Si ya se amplificó
// lo suficiente, ese sorteo casi siempre cae en la ruta correcta,
// pero el mecanismo que lo logró fue la amplificación, no el azar.
function weightedRandomPick(probs) {
  const r = Math.random();
  let acc = 0;
  for (let i = 0; i < probs.length; i++) {
    acc += probs[i];
    if (r <= acc) return i;
  }
  return probs.length - 1; // por si acaso hay error de redondeo
}

function quantumMeasure() {
  stopQuantumPlaying();
  quantumMeasured = true;

  const chosenIdx = weightedRandomPick(quantumProbs);
  const chosenRoute = ALL_ROUTES[chosenIdx];
  const dist = routeDistance(chosenRoute);

  drawPoints();
  drawRoute(chosenRoute, '#4fe3c1', 1);

  qStatState.textContent = 'Medido';
  qResultMsg.textContent =
    `Medición tras ${quantumIterations} iteraciones: ruta de ${dist.toFixed(1)} px ` +
    `(probabilidad al medir: ${(quantumProbs[chosenIdx] * 100).toFixed(1)}%).`;

  qBtnPlay.disabled = true;
  qBtnStep.disabled = true;
  qBtnMeasure.disabled = true;
}

// --- Controles ---

function startQuantumPlaying() {
  if (quantumPlayTimer) return;
  qBtnPlay.textContent = '⏸ Pausar';
  quantumPlayTimer = setInterval(quantumAmplifyStep, 350);
}

function stopQuantumPlaying() {
  clearInterval(quantumPlayTimer);
  quantumPlayTimer = null;
  qBtnPlay.textContent = '▶ Amplificar';
}

qBtnPlay.addEventListener('click', () => {
  if (quantumPlayTimer) stopQuantumPlaying();
  else startQuantumPlaying();
});

qBtnStep.addEventListener('click', () => {
  stopQuantumPlaying();
  quantumAmplifyStep();
});

qBtnMeasure.addEventListener('click', quantumMeasure);

qBtnReset.addEventListener('click', () => {
  stopQuantumPlaying();
  quantumProbs = new Array(ALL_ROUTES.length).fill(1 / ALL_ROUTES.length);
  quantumIterations = 0;
  quantumMeasured = false;

  qBtnPlay.disabled = false;
  qBtnStep.disabled = false;
  qBtnMeasure.disabled = false;
  qStatState.textContent = 'Superposición';
  qResultMsg.textContent = '';

  updateQuantumStats();
  drawQuantumSuperposition();
});

// --- Dibujo inicial al cargar la página ---
drawPoints();
updateQuantumStats();