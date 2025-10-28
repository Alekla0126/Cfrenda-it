// Variables globales para la ofrenda tradicional
let petalsInterval;
let musicPlaying = false;
let audioContext;
let velasEncendidas = new Set();

// Inicializar la aplicación cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    initializePetals();
    initializeCandles();
    initializeMessages();
    initializeMusic();
    initializeCopal();
    cleanupOverlays(); // Limpiar cualquier overlay residual
    showWelcomeMessage();
});

// Función para limpiar overlays residuales que puedan estar causando opacidad
function cleanupOverlays() {
    // Remover cualquier overlay que pueda estar causando problemas
    const existingOverlays = document.querySelectorAll('[style*="position: fixed"][style*="z-index"]');
    existingOverlays.forEach(overlay => {
        if (overlay.style.opacity === '0' || overlay.style.display === 'none') {
            overlay.remove();
        }
    });
    
    // Asegurar que el body tenga la opacidad correcta
    document.body.style.opacity = '1';
    document.body.style.filter = 'none';
}

// Función para mostrar mensaje de bienvenida
function showWelcomeMessage() {
    setTimeout(() => {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.5s ease;
        `;
        
        const welcomeCard = document.createElement('div');
        welcomeCard.style.cssText = `
            background: linear-gradient(135deg, #8B0084, #1a1a1a);
            padding: 3rem;
            border-radius: 25px;
            border: 5px solid #FFD700;
            text-align: center;
            color: #FFF8DC;
            font-family: 'Cinzel', serif;
            max-width: 600px;
            box-shadow: 0 25px 50px rgba(0,0,0,0.7);
            transform: scale(0.8);
            transition: transform 0.5s ease;
        `;
        
        welcomeCard.innerHTML = `
            <h2 style="color: #FFD700; margin-bottom: 1rem; font-size: 2.5rem;">💀 DÍA DE MUERTOS 💀</h2>
            <h3 style="color: #FF8C00; margin-bottom: 1.5rem; font-family: 'Dancing Script', cursive;">Ofrenda Virtual Universitaria</h3>
            <p style="line-height: 1.6; margin-bottom: 2rem; font-size: 1.1rem;">
                Bienvenido a nuestra ofrenda digital dedicada a las computadoras 
                que sirvieron fielmente a la Universidad de las Ciencias Policiales.
            </p>
            <p style="color: #E4007C; margin-bottom: 2rem; font-family: 'Dancing Script', cursive; font-size: 1.2rem;">
                "Sus memorias viven para siempre en nuestros corazones digitales"
            </p>
            <button id="enterOfrenda" style="
                background: linear-gradient(45deg, #FF8C00, #FFD700);
                color: #1a1a1a;
                border: none;
                padding: 15px 30px;
                border-radius: 25px;
                font-weight: bold;
                cursor: pointer;
                font-family: 'Cinzel', serif;
                font-size: 1.1rem;
                transition: all 0.3s ease;
            ">🕯️ Entrar a la Ofrenda 🕯️</button>
        `;
        
        document.body.appendChild(overlay);
        
        // Animar entrada
        setTimeout(() => {
            overlay.style.opacity = '1';
            welcomeCard.style.transform = 'scale(1)';
        }, 100);
        
        // Evento para entrar
        document.getElementById('enterOfrenda').addEventListener('click', () => {
            overlay.style.opacity = '0';
            welcomeCard.style.transform = 'scale(0.8)';
            setTimeout(() => {
                document.body.removeChild(overlay);
                iniciarCeremonia();
            }, 500);
        });
        
        overlay.appendChild(welcomeCard);
    }, 1000);
}

// Función para iniciar la ceremonia
function iniciarCeremonia() {
    // Encender algunas velas automáticamente
    setTimeout(() => {
        encenderVela('1');
        setTimeout(() => encenderVela('3'), 500);
        setTimeout(() => encenderVela('7'), 1000);
        setTimeout(() => encenderVela('10'), 1500);
    }, 1000);
    
    // Mostrar papel picado cayendo
    startPapelPicado();
    
    // Iniciar humo de copal
    startCopalSmoke();
}

// Inicializar papel picado cayendo
function initializePetals() {
    const container = document.getElementById('papel-picado');
    if (!container) return;
    
    startPapelPicado();
}

function startPapelPicado() {
    if (petalsInterval) clearInterval(petalsInterval);
    
    petalsInterval = setInterval(() => {
        createPapelPiece();
    }, 3000);
}

function createPapelPiece() {
    const container = document.getElementById('papel-picado');
    if (!container) return;
    
    const pieces = ['🏮', '🎭', '⭐', '🌸', '🍃', '💙', '🌼', '🌻'];
    const colors = ['#FF8C00', '#8B0084', '#FFD700', '#E4007C', '#228B22', '#1E3A8A'];
    
    const piece = document.createElement('div');
    piece.className = 'papel-piece';
    piece.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    piece.style.left = Math.random() * 100 + '%';
    piece.style.color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (Math.random() * 3 + 5) + 's';
    piece.style.animationDelay = Math.random() * 2 + 's';
    
    container.appendChild(piece);
    
    // Remover después de la animación
    setTimeout(() => {
        if (piece.parentNode) {
            piece.parentNode.removeChild(piece);
        }
    }, 8000);
}

// Inicializar velas de la ofrenda
function initializeCandles() {
    const velas = document.querySelectorAll('.vela-ofrenda');
    
    velas.forEach(vela => {
        vela.addEventListener('click', () => {
            const velaId = vela.getAttribute('data-vela');
            toggleVela(velaId);
        });
        
        // Efecto hover
        vela.addEventListener('mouseenter', () => {
            vela.style.filter = 'brightness(1.2)';
        });
        
        vela.addEventListener('mouseleave', () => {
            vela.style.filter = 'brightness(1)';
        });
    });
}

// Función para encender/apagar vela individual
function toggleVela(velaId) {
    const vela = document.querySelector(`[data-vela="${velaId}"]`);
    if (!vela) return;
    
    if (velasEncendidas.has(velaId)) {
        apagarVela(velaId);
    } else {
        encenderVela(velaId);
    }
}

// Encender vela específica
function encenderVela(velaId) {
    const vela = document.querySelector(`[data-vela="${velaId}"]`);
    if (!vela) return;
    
    vela.classList.add('encendida', 'efecto-encendido');
    velasEncendidas.add(velaId);
    
    // Crear efecto de luz
    createLightEffect(vela);
    
    // Remover clase de animación después del efecto
    setTimeout(() => {
        vela.classList.remove('efecto-encendido');
    }, 1000);
    
    // Sonido de encendido (opcional)
    playSound('encender');
}

// Apagar vela específica  
function apagarVela(velaId) {
    const vela = document.querySelector(`[data-vela="${velaId}"]`);
    if (!vela) return;
    
    vela.classList.remove('encendida');
    velasEncendidas.delete(velaId);
    
    // Remover efecto de luz
    removeLightEffect(vela);
    
    // Sonido de apagar (opcional)
    playSound('apagar');
}

// Crear efecto de luz alrededor de la vela
function createLightEffect(vela) {
    const light = document.createElement('div');
    light.className = 'vela-light-effect';
    light.style.cssText = `
        position: absolute;
        top: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 30px;
        height: 30px;
        background: radial-gradient(circle, rgba(255,215,0,0.6), transparent);
        border-radius: 50%;
        pointer-events: none;
        animation: light-glow 2s ease-in-out infinite;
    `;
    
    vela.style.position = 'relative';
    vela.appendChild(light);
}

// Remover efecto de luz
function removeLightEffect(vela) {
    const light = vela.querySelector('.vela-light-effect');
    if (light) {
        light.remove();
    }
}

// Funciones de control de velas
function encenderTodasLasVelas() {
    const velas = document.querySelectorAll('.vela-ofrenda');
    velas.forEach((vela, index) => {
        setTimeout(() => {
            const velaId = vela.getAttribute('data-vela');
            encenderVela(velaId);
        }, index * 200);
    });
}

function apagarTodasLasVelas() {
    const velas = document.querySelectorAll('.vela-ofrenda');
    velas.forEach((vela, index) => {
        setTimeout(() => {
            const velaId = vela.getAttribute('data-vela');
            apagarVela(velaId);
        }, index * 100);
    });
}

function efectoVelasParpadeo() {
    const velas = document.querySelectorAll('.vela-ofrenda.encendida');
    velas.forEach(vela => {
        vela.classList.add('efecto-parpadeo');
        setTimeout(() => {
            vela.classList.remove('efecto-parpadeo');
        }, 1500);
    });
}

// Inicializar sistema de mensajes
function initializeMessages() {
    const addButton = document.getElementById('addMessage');
    const messageText = document.getElementById('messageText');
    const authorName = document.getElementById('authorName');
    const messagesDisplay = document.getElementById('messagesDisplay');
    
    if (!addButton || !messageText || !messagesDisplay) return;
    
    addButton.addEventListener('click', () => {
        const message = messageText.value.trim();
        const author = authorName.value.trim() || 'Anónimo';
        
        if (message) {
            addNewMessage(message, author);
            messageText.value = '';
            authorName.value = '';
        }
    });
    
    // Enter para enviar mensaje
    messageText.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            addButton.click();
        }
    });
}

// Agregar nuevo mensaje al altar
function addNewMessage(message, author) {
    const messagesDisplay = document.getElementById('messagesDisplay');
    if (!messagesDisplay) return;
    
    const iconos = ['🏛️', '⚖️', '👮', '🎓', '💻', '🖥️', '⌨️', '🖨️'];
    const icono = iconos[Math.floor(Math.random() * iconos.length)];
    
    const messageElement = document.createElement('div');
    messageElement.className = 'pergamino-recuerdo nuevo-mensaje';
    messageElement.style.opacity = '0';
    messageElement.style.transform = 'translateY(20px)';
    
    messageElement.innerHTML = `
        <div class="sello-universitario">${icono}</div>
        <p>"${message}"</p>
        <small>- ${author}</small>
    `;
    
    messagesDisplay.insertBefore(messageElement, messagesDisplay.firstChild);
    
    // Animar entrada
    setTimeout(() => {
        messageElement.style.transition = 'all 0.5s ease';
        messageElement.style.opacity = '1';
        messageElement.style.transform = 'translateY(0)';
    }, 100);
    
    // Efecto especial para mensaje nuevo
    setTimeout(() => {
        messageElement.classList.remove('nuevo-mensaje');
    }, 2000);
    
    // Guardar en localStorage
    saveMessage(message, author, icono);
}

// Guardar mensaje en localStorage
function saveMessage(message, author, icono) {
    const messages = JSON.parse(localStorage.getItem('ofrendaMessages') || '[]');
    messages.unshift({
        message,
        author,
        icono,
        timestamp: new Date().toISOString()
    });
    
    // Mantener solo los últimos 20 mensajes
    if (messages.length > 20) {
        messages.splice(20);
    }
    
    localStorage.setItem('ofrendaMessages', JSON.stringify(messages));
}

// Cargar mensajes guardados
function loadSavedMessages() {
    const messages = JSON.parse(localStorage.getItem('ofrendaMessages') || '[]');
    const messagesDisplay = document.getElementById('messagesDisplay');
    
    if (!messagesDisplay) return;
    
    messages.forEach(msg => {
        const messageElement = document.createElement('div');
        messageElement.className = 'pergamino-recuerdo';
        messageElement.innerHTML = `
            <div class="sello-universitario">${msg.icono}</div>
            <p>"${msg.message}"</p>
            <small>- ${msg.author}</small>
        `;
        messagesDisplay.appendChild(messageElement);
    });
}

// Inicializar música ceremonial
function initializeMusic() {
    const playMusic = document.getElementById('playMusic');
    const stopMusic = document.getElementById('stopMusic');
    
    if (!playMusic || !stopMusic) return;
    
    playMusic.addEventListener('click', startCeremonialMusic);
    stopMusic.addEventListener('click', stopCeremonialMusic);
}

function startCeremonialMusic() {
    if (musicPlaying) return;
    
    const playButton = document.getElementById('playMusic');
    const stopButton = document.getElementById('stopMusic');
    
    // Crear audio context para sonidos rituales
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    musicPlaying = true;
    playButton.style.display = 'none';
    stopButton.style.display = 'inline-block';
    
    // Simular música con osciladores (sonidos ambientales)
    createAmbientSounds();
}

function stopCeremonialMusic() {
    const playButton = document.getElementById('playMusic');
    const stopButton = document.getElementById('stopMusic');
    
    musicPlaying = false;
    playButton.style.display = 'inline-block';
    stopButton.style.display = 'none';
    
    if (audioContext) {
        audioContext.close();
        audioContext = null;
    }
}

function createAmbientSounds() {
    if (!audioContext || !musicPlaying) return;
    
    // Crear oscilador para sonidos ambientales
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(220, audioContext.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 2);
    gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 8);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 8);
    
    // Repetir sonidos ambientales
    if (musicPlaying) {
        setTimeout(createAmbientSounds, 10000);
    }
}

// Inicializar humo de copal
function initializeCopal() {
    const encenderCopal = document.getElementById('encenderCopal');
    if (!encenderCopal) return;
    
    encenderCopal.addEventListener('click', () => {
        startCopalSmoke();
        showCopalMessage();
    });
}

function startCopalSmoke() {
    const copalContainer = document.getElementById('copal-smoke');
    if (!copalContainer) return;
    
    // Limpiar partículas existentes
    copalContainer.innerHTML = '';
    
    // Crear partículas de humo
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createSmokeParticle();
        }, i * 200);
    }
}

function createSmokeParticle() {
    const copalContainer = document.getElementById('copal-smoke');
    if (!copalContainer) return;
    
    const particle = document.createElement('div');
    particle.className = 'smoke-particle';
    particle.style.left = (Math.random() * 100) + '%';
    particle.style.animationDelay = Math.random() * 2 + 's';
    particle.style.animationDuration = (Math.random() * 2 + 4) + 's';
    
    copalContainer.appendChild(particle);
    
    // Remover partícula después de la animación
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 6000);
}

function showCopalMessage() {
    const mensaje = document.createElement('div');
    mensaje.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #228B22, #1a1a1a);
        color: #FFF8DC;
        padding: 2rem;
        border-radius: 20px;
        border: 3px solid #FFD700;
        text-align: center;
        z-index: 999;
        font-family: 'Dancing Script', cursive;
        font-size: 1.3rem;
        opacity: 0;
        transition: opacity 0.5s ease;
    `;
    
    mensaje.innerHTML = `
        <h3 style="color: #FFD700; margin-bottom: 1rem;">🌿 Copal Sagrado Encendido 🌿</h3>
        <p>El humo sagrado lleva nuestras oraciones<br>hacia las almas de nuestras computadoras</p>
    `;
    
    document.body.appendChild(mensaje);
    
    setTimeout(() => {
        mensaje.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        mensaje.style.opacity = '0';
        setTimeout(() => {
            if (mensaje.parentNode) {
                mensaje.parentNode.removeChild(mensaje);
            }
        }, 500);
    }, 3000);
}

// Función para reproducir sonidos
function playSound(type) {
    if (!audioContext) return;
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (type === 'encender') {
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.3);
    } else if (type === 'apagar') {
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(220, audioContext.currentTime + 0.2);
    }
    
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
}

// Interacciones especiales con calaveras
document.addEventListener('DOMContentLoaded', function() {
    const calaveras = document.querySelectorAll('.calavera-sugar');
    
    calaveras.forEach(calavera => {
        calavera.addEventListener('click', () => {
            const name = calavera.getAttribute('data-name');
            showCalaveraMessage(name);
            calavera.style.animation = 'calavera-shake 0.5s ease-in-out';
            
            setTimeout(() => {
                calavera.style.animation = '';
            }, 500);
        });
    });
});

function showCalaveraMessage(name) {
    const messages = {
        'Dell': 'Dell trabajó incansablemente procesando reportes criminales y formando nuevos policías.',
        'HP': 'HP guardó miles de evidencias digitales que ayudaron a resolver casos importantes.',
        'Lenovo': 'Lenovo fue compañera fiel en las investigaciones más complejas de la universidad.',
        'Acer': 'Acer sirvió en los laboratorios de cómputo donde estudiaron generaciones de cadetes.'
    };
    
    const mensaje = messages[name] || `${name} sirvió con honor en nuestra institución.`;
    
    // Mostrar mensaje flotante
    const tooltip = document.createElement('div');
    tooltip.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.9);
        color: #FFD700;
        padding: 1rem;
        border-radius: 10px;
        font-family: 'Dancing Script', cursive;
        font-size: 1.1rem;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
        max-width: 300px;
        text-align: center;
    `;
    
    tooltip.textContent = mensaje;
    document.body.appendChild(tooltip);
    
    setTimeout(() => {
        tooltip.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        tooltip.style.opacity = '0';
        setTimeout(() => {
            if (tooltip.parentNode) {
                tooltip.parentNode.removeChild(tooltip);
            }
        }, 300);
    }, 3000);
}

// Añadir animación CSS para calaveras
const style = document.createElement('style');
style.textContent = `
    @keyframes calavera-shake {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(-5deg); }
        75% { transform: rotate(5deg); }
    }
    
    @keyframes light-glow {
        0%, 100% { opacity: 0.6; transform: translateX(-50%) scale(1); }
        50% { opacity: 1; transform: translateX(-50%) scale(1.2); }
    }
    
    .nuevo-mensaje {
        border-left: 5px solid #FF8C00 !important;
        box-shadow: 0 0 20px rgba(255,140,0,0.3) !important;
    }
`;
document.head.appendChild(style);

// Cargar mensajes guardados al inicializar
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(loadSavedMessages, 2000);
});

// Función para prevenir opacidad durante el scroll
document.addEventListener('scroll', function() {
    // Asegurar que no hay elementos opacos interfiriendo
    const body = document.body;
    if (body.style.opacity !== '' && body.style.opacity !== '1') {
        body.style.opacity = '1';
    }
    
    // Remover cualquier filter que pueda estar causando opacidad
    if (body.style.filter && body.style.filter !== 'none') {
        body.style.filter = 'none';
    }
});

// Función de emergencia para limpiar la pantalla si se opaca
function limpiarPantalla() {
    // Remover todos los overlays temporales
    const overlays = document.querySelectorAll('[style*="position: fixed"]');
    overlays.forEach(overlay => {
        if (overlay.id !== 'papel-picado' && overlay.id !== 'copal-smoke') {
            overlay.remove();
        }
    });
    
    // Restaurar opacidad del body
    document.body.style.opacity = '1';
    document.body.style.filter = 'none';
    
    // Mostrar mensaje de confirmación
    console.log('Pantalla limpiada - opacidad restaurada');
}

// Atajo de teclado para limpiar la pantalla (Ctrl + L)
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'l') {
        e.preventDefault();
        limpiarPantalla();
    }
});