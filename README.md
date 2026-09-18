# Bit vs Qubit — TSP del Dron

Comparación visual e interactiva entre un enfoque clásico y uno cuántico
para resolver el Problema del Vendedor Viajero (TSP).

## 📦 Caso de estudio

Un dron debe visitar 5 puntos fijos en el mapa y regresar por el camino
más corto posible.

- **Modo clásico (bit):** prueba las rutas una por una (fuerza bruta) y
  se queda con la de menor distancia.
- **Modo cuántico (qubit):** sostiene todas las rutas posibles a la vez
  (superposición) y va inclinando la probabilidad hacia la ruta más
  corta, iteración por iteración.

Ambos modos comparten el mismo canvas, permitiendo alternar entre ellos
con las pestañas de la interfaz y comparar cómo llegan a la solución.

## 🚀 Tecnologías utilizadas

- HTML5 (Canvas)
- CSS3
- JavaScript

## 🖥 Cómo ejecutar el proyecto

No requiere instalación ni dependencias. Solo clona el repositorio y
abre `index.html` en tu navegador:

\`\`\`
git clone https://github.com/yayot0/bit-vs-qubit-tsp.git
cd bit-vs-qubit-tsp
\`\`\`

Luego abre `index.html` directamente con doble clic, o desde terminal:

\`\`\`
xdg-open index.html
\`\`\`