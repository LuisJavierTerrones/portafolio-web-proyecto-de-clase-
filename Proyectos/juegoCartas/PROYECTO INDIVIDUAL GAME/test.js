
// JavaScript
function menu() {
    let menuDiv = document.createElement('div');
    menuDiv.className = 'menuWindow';
    document.querySelector('#game').appendChild(menuDiv);
    
    // Título del juego
    let title = document.createElement('h1');
    title.className = 'gameTitle';
    title.textContent = 'MI JUEGO';
    menuDiv.appendChild(title);
    
    // Contenedor de botones
    let buttonContainer = document.createElement('div');
    buttonContainer.className = 'buttonContainer';
    menuDiv.appendChild(buttonContainer);
    
    // Botón de jugar
    let buttonGame = document.createElement('button');
    buttonGame.id = 'playbutton';
    buttonGame.className = 'buttonGame';
    buttonGame.textContent = 'Jugar';
    buttonContainer.appendChild(buttonGame);
    
    // Botón de opciones (opcional)
    let buttonOptions = document.createElement('button');
    buttonOptions.className = 'buttonGame buttonSecondary';
    buttonOptions.textContent = 'Opciones';
    buttonContainer.appendChild(buttonOptions);
    
    // Event listeners
    buttonGame.addEventListener("click", function(){
        menuDiv.classList.add('fadeOut');
        setTimeout(() => {
            level = 24;
            game();
            menuDiv.remove();
        }, 300);
    });
    
    buttonOptions.addEventListener("click", function(){
        alert('Opciones próximamente...');
    });
    
    // Animación de entrada
    setTimeout(() => {
        menuDiv.classList.add('show');
    }, 10);
}

menu();