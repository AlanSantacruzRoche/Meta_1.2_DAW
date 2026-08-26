const titulo = document.getElementById("titulo");

titulo.textContent = "¡Manipulación del DOM!";

const parrafos = document.querySelectorAll(".parrafo");

parrafos.forEach(function(parrafo) {
    parrafo.style.color = "blue";
});

const primerElemento = document.querySelector("#lista li");

primerElemento.textContent = "Elemento Modificado";

const lista = document.getElementById("lista");

const nuevoElemento = document.createElement("li");

nuevoElemento.textContent = "Elemento 3";

lista.appendChild(nuevoElemento);

const nuevoParrafo = document.createElement("p");

nuevoParrafo.textContent = "Este es un párrafo nuevo";

const todosLosParrafos = document.querySelectorAll(".parrafo");

const segundoParrafo = todosLosParrafos[1];

segundoParrafo.insertAdjacentElement("afterend", nuevoParrafo);

const elementosLista = document.querySelectorAll("#lista li");

elementosLista[1].remove();

function getRandomColor() {

    const letters = "0123456789ABCDEF";

    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

const boton = document.getElementById("boton");

boton.addEventListener("click", function() {
    const colorAleatorio = getRandomColor();
    document.body.style.backgroundColor = colorAleatorio;
});

titulo.style.fontSize = "48px";

primerParrafo = document.querySelector(".parrafo");

primerParrafo.style.border = "2px solid red";

lista.style.listStyle = "none";

lista.style.padding = "0";

const elementos = document.querySelectorAll("#lista li");

elementos.forEach(function(elemento) {
    elemento.style.display = "inline-block";
    elemento.style.marginRight = "15px";
});