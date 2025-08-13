// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. 
// Aquí deberás desarrollar la lógica para resolver el problema.
//comenzamos creando el Array para almacenar los nombres de los amigos
// Declaramos la variable de tipo array para almacenar los nombres de los amigos
let amigos = [];

// --- Función para agregar amigos ---
function agregarAmigo() {
    // 1. Capturar el valor del campo de entrada
    const inputAmigo = document.getElementById('amigo');
    const nombre = inputAmigo.value.trim(); // Usamos .trim() para eliminar espacios en blanco

    // 2. Validar la entrada
    if (nombre === '') {
        alert('Por favor, inserte un nombre.');
        return; // Detiene la ejecución si el campo está vacío
    }

    // 3. Actualizar el array de amigos
    amigos.push(nombre);

    // 4. Limpiar el campo de entrada
    inputAmigo.value = '';

    // Llamamos a la función para mostrar la lista de amigos actualizada
    mostrarAmigos();

}

// Función para mostrar la lista de amigos en el HTML
function mostrarAmigos() {
    // 1. Obtener el elemento de la lista
    const listaAmigos = document.getElementById('listaAmigos');

    // 2. Limpiar la lista existente
    listaAmigos.innerHTML = '';

    // 3. Iterar sobre el arreglo y agregar elementos
    for (let i = 0; i < amigos.length; i++) {
        const amigo = amigos[i];
        
        // 4. Crear un nuevo elemento de lista (<li>) y agregarlo
        const li = document.createElement('li');
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    }
}

// --- Función para sortear un amigo de manera aleatoria ---
function sortearAmigo() {
    // 1. Validar que haya amigos disponibles
    if (amigos.length === 0) {
        alert('No hay amigos en la lista para sortear.');
        return;
    }

    // 2. Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // 3. Obtener el nombre sorteado
    const amigoSorteado = amigos[indiceAleatorio];

    // 4. Mostrar el resultado
    const resultadoElemento = document.getElementById('resultado');
    resultadoElemento.innerHTML = `¡El amigo sorteado es: <strong>${amigoSorteado}</strong>!`;
 
    // Para verificar el resultado del sorteo en la consola
    console.log("Amigo sorteado:", amigoSorteado);
}