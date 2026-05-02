
// 1. Buscamos el botón en el HTML usando su clase
const boton = document.querySelector('.mi-boton');

// 2. Le decimos qué hacer cuando alguien haga clic
boton.addEventListener('click', function() {
    // Creamos una alerta sencilla
    alert('¡Bienvenido a Glow Drink! 🍸 Estamos preparando algo especial.');
    
    // También podemos cambiar algo en la página automáticamente
    document.querySelector('h1').textContent = "¡CÓCTEL LISTO!";
    document.querySelector('h1').style.color = "#ff00ff"; // Cambia a un color magenta
});