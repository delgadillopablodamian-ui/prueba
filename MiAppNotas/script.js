const botonNuevaNota = document.getElementById("nuevaNota");
const editor = document.getElementById("editor");
const botonGuardar = document.getElementById("guardar");

const titulo = document.getElementById("titulo");
const contenido = document.getElementById("contenido");

const listaNotas = document.getElementById("listaNotas");


botonNuevaNota.addEventListener("click", function() {
    editor.style.display = "block";
});


botonGuardar.addEventListener("click", function() {

    const nota = {
        titulo: titulo.value,
        contenido: contenido.value
    };

    localStorage.setItem("miNota", JSON.stringify(nota));

    mostrarNota();

    titulo.value = "";
    contenido.value = "";

    editor.style.display = "none";
});


function mostrarNota() {

    const notaGuardada = localStorage.getItem("miNota");

    if (notaGuardada) {

        const nota = JSON.parse(notaGuardada);

        listaNotas.innerHTML = `
            <div>
                <h3>${nota.titulo}</h3>
                <p>${nota.contenido}</p>

                <button id="eliminar">Eliminar</button>
            </div>
        `;

        document.getElementById("eliminar").addEventListener("click", function() {
            localStorage.removeItem("miNota");

            listaNotas.innerHTML = "";

            alert("Nota eliminada");
        });
    }
}
