let bloqueado = false;
let contador = 0;

const partes = document.querySelectorAll(".parte");
const container = document.querySelector(".container");

partes.forEach((parte, index) => {
    parte.addEventListener("click", () => {
        if (bloqueado) {
            contador++;
            console.log("Clics tras bloqueo: " + contador);
            
            if (contador >= 3) {
                // Al tercer clic, volvemos a la hora real (0 minutos extra)
                mostrarHora(0);
                // Opcional: si quieres que se pueda volver a usar, reseteamos:
                // bloqueado = false; 
                // contador = 0;
            }
            return; 
        }

        ejecutarAccion(index + 1);
    });
});

function ejecutarAccion(num) {
    bloqueado = true;
    
    // Cambiar fondo
    document.body.style.backgroundImage = "url('imagen.jpg')";

    // Mostramos la hora con el truco de los minutos extra
    mostrarHora(num);
}

function mostrarHora(minutosExtra) {
    // Obtenemos la fecha de "ahora" real
    const ahora = new Date();
    
    // IMPORTANTE: Solo sumamos si minutosExtra es distinto de 0
    if (minutosExtra !== 0) {
        ahora.setMinutes(ahora.getMinutes() + minutosExtra);
    }

    const numero = document.getElementById("numero");
    const fecha = document.getElementById("fecha");
    const candado = document.getElementById("candado");

    // Formato de hora y minutos
    let h = ahora.getHours().toString().padStart(2, "0");
    let m = ahora.getMinutes().toString().padStart(2, "0");

    numero.innerHTML = h + "<br>" + m;

    const dias = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
    const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

    // Esto te dará la fecha exacta de hoy
    fecha.innerText = 
        dias[ahora.getDay()] + ", " + 
        ahora.getDate() + " de " + 
        meses[ahora.getMonth()];

    // Mostrar elementos
    numero.style.display = "block";
    fecha.style.display = "block";
    candado.style.display = "block";
}