function siguiente(actualID, proximaID) {
    // Buscamos la ventana actual y le quitamos la clase 'active' para ocultarla
    document.getElementById(actualID).classList.remove('active');
    
    // Buscamos la siguiente ventana y le ponemos 'active' para mostrarla
    document.getElementById(proximaID).classList.add('active');
}

function siguiente(actualID, proximaID) {
    // 1. Ocultar la ventana donde estamos
    document.getElementById(actualID).style.display = 'none';
    
    // 2. Mostrar la siguiente ventana
    const proxima = document.getElementById(proximaID);
    proxima.style.display = 'block';
    
    // 3. Añadir una pequeña animación de entrada por código
    proxima.style.animation = 'fadeIn 0.5s';
}