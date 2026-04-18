const osito = document.getElementById("osito");

// Reinicia el GIF cada cierto tiempo
setInterval(() => {
    osito.src = "";
    osito.src = "https://i.pinimg.com/originals/f1/70/aa/f170aad90818e1d06cf59c6f9bb60571.gif";
}, 4000); // ajusta el tiempo si quieres

const texto = "Te pido perdon por lo que hice y me disculpo por los errores que cometi, no supe valorar el cariño que me dabas y las buenas intenciones que tenías conmigo, te hice enojar, te puse triste, y creeme me odio por eso, y me da miedo perderte, perdón por no ser el novio que esperabas, y todo este tiempo me no pude dejar de pensar en ti en como estabas, decirte un hola, saber si estás comiendo bien, por miedo, y me doy cuenta cuan miedoso soy y solo sirvo para lastimarte, en mi mente pasaron varios pensamientos: que talvez hibas estar mejor con alguien más, que quizá así hibas a ser más feliz y eso al mismo tiempo me dolía, pero aquí estoy ahora, disculpándome de todo corazón, y lo único que quiero es no perderte, sin embargo quizá llegue tarde para recuperarte, pero espero estar a tiempo para darte almenos paz al saber que lo siento desde lo más profundo de mi corazón, y pase lo que pase el sentimiento que siento por ti nunca cambiará, porque puedes amar toda tu vida, pero amar a la persona correcta es algo que casi nunca llega a la vida 💖, y gracias a Dios tu llegaste a mi vida...";
const contenedor = document.getElementById("mensaje");

let i = 0;

function escribir() {
    if (i < texto.length) {
        contenedor.innerHTML += texto.charAt(i);
        i++;
        setTimeout(escribir, 50); // velocidad (más bajo = más rápido)
    }
}

// iniciar al cargar la página
window.onload = escribir;