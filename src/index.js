import 'bootstrap/dist/css/bootstrap.min.css';
import '../dist/public/css/main.css'
import Buscador from './Buscador.js';

const textInput = document.getElementById('text-input');
const searchTermInput = document.getElementById('search-term');
const searchBtn = document.getElementById('search-btn');
const textContent = document.getElementById('text-content');
const matchCount = document.getElementById('match-count');

const replaceTermInput = document.getElementById('replace-term');
const replaceBtn = document.getElementById('replace-btn');

searchBtn.addEventListener('click', () => {
    const texto = textInput.value;
    const termino = searchTermInput.value.trim();

    const resultado = Buscador.resaltarCoincidencias(texto, termino);

    textContent.innerHTML = resultado.resaltado;
    matchCount.textContent = resultado.cantidad;
});

replaceBtn.addEventListener('click', () => {
    const texto = textInput.value;
    const termino = searchTermInput.value.trim();
    const reemplazo = replaceTermInput.value;

    const textoNuevo = Buscador.reemplazarCoincidencias(texto, termino, reemplazo);

    textInput.value = textoNuevo;

    const resultado = Buscador.resaltarCoincidencias(textoNuevo, reemplazo);
    textContent.innerHTML = resultado.resaltado;
    matchCount.textContent = resultado.cantidad;
});
