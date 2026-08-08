// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Si tú sabes que te quiero", time: 15 },
  { text: "Que sin ti mi amor me muero", time: 18 },
  { text: "Nunca dudes que te extraño", time: 27 },
  { text: "Nunca dudes que te amo", time: 32 },
  { text: "A pesar de estar ausente", time: 33 },
  { text: "En mi mente estás presente", time: 41 },
  { text: "Y no importa la distancia", time: 47 },
  { text: "Que a nosotros nos aparte", time: 54 },
  { text: "Siento ansias del regreso", time: 59 },
  { text: "Siento ansias de besarte", time: 67 },
  { text: "Y en mis brazos amarrate", time: 72 },
  { text: "Y gritarte que eres mía", time: 78 },
  { text: "Fernanda si tú sabes que te quiero", time: 83 },
  { text: "Que sin ti mi amor me muero", time: 91 },
  { text: "Nunca dudes que te amo", time: 97 },
  { text: "Nunca dudes que te extraño", time: 104 },
  { text: "Que te amo", time: 108 },
  { text: "Tú y yo por siempre tú y yo, tú y yo por siempre tú y yo", time: 144 },
  { text: "Desde que te conocí sentí", time: 148 },
  { text: "Que mi cuerpo vibraba obsesión", time: 153 },
  { text: "De ser tuyo para siempre, por siempre cariño", time: 158 },
  { text: "Por siempre mi amor", time: 164 },
  { text: "Tú y yo por siempre tú y yo, tú y yo por siempre tú y yo", time: 169 },
  { text: "Nunca dudes de mi amor", time: 176 },
  { text: "Solo en ti pienso cariño", time: 183 },
  { text: "Nunca dudes, nunca dudes", time: 188 },
  { text: "De mí, de mi cariño.", time: 140 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);