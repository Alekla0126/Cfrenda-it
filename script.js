// Variables globales
let petalsInterval;
let musicPlaying = false;
let audioContext;

// Inicializar la aplicación cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    initializePetals();
    initializeCandles();
    initializeMessages();
    initializeMusic();
    initializeMemoryCards();
    showWelcomeMessage();
});

// Función para mostrar mensaje de bienvenida
function showWelcomeMessage() {
    setTimeout(() => {
        // Crear overlay de bienvenida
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
        `;
        
        welcomeCard.innerHTML = `
            <h2 style="color: #FFD700; margin-bottom: 1rem; font-size: 2.5rem;">💀 DÍA DE MUERTOS 💀</h2>
            <h3 style="color: #FF8C00; margin-bottom: 1.5rem; font-size: 1.5rem;">Universidad de las Ciencias Policiales</h3>
            <p style="margin-bottom: 1.5rem; line-height: 1.6;">
                Esta ofrenda virtual honra a todas las computadoras que sirvieron fielmente 
                a nuestra institución y que ahora descansan en paz digital.
            </p>
            <p style="margin-bottom: 2rem; font-style: italic; color: #FF8C00;">
                Enciende las velas sagradas, toca las calaveras de azúcar y deja tus recuerdos 
                en el libro digital.
            </p>
            <button onclick="closeWelcome()" style="
                background: linear-gradient(45deg, #E4007C, #FF8C00);
                color: white;
                border: none;
                padding: 1rem 2rem;
                border-radius: 25px;
                font-family: 'Cinzel', serif;
                font-size: 1.1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            ">🕯️ Entrar al Altar 🕯️</button>
        `;
        
        overlay.appendChild(welcomeCard);
        document.body.appendChild(overlay);
        
        // Mostrar con animación
        setTimeout(() => {
            overlay.style.opacity = '1';
        }, 100);
        
        // Función global para cerrar
        window.closeWelcome = function() {
            overlay.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(overlay);
            }, 500);
        };
    }, 1000);
}

// Función para crear papel picado cayendo
function initializePetals() {
    const papelContainer = document.getElementById('papel-picado');
    const papelPieces = ['�', '�', '💀', '�', '⭐', '🌸'];
    
    function createPapelPiece() {
        const papel = document.createElement('div');
        papel.classList.add('papel-piece');
        papel.textContent = papelPieces[Math.floor(Math.random() * papelPieces.length)];
        
        // Posición y velocidad aleatoria
        papel.style.left = Math.random() * 100 + '%';
        papel.style.animationDuration = (Math.random() * 6 + 8) + 's';
        papel.style.animationDelay = Math.random() * 3 + 's';
        
        papelContainer.appendChild(papel);
        
        // Remover después de la animación
        setTimeout(() => {
            if (papel.parentNode) {
                papel.parentNode.removeChild(papel);
            }
        }, 12000);
    }
    
    // Inicializar humo de copal
    initializeCopalSmoke();
    
    // Crear papel picado cada cierto tiempo
    petalsInterval = setInterval(createPapelPiece, 2500);
    
    // Crear algunas piezas iniciales
    for (let i = 0; i < 6; i++) {
        setTimeout(createPapelPiece, i * 500);
    }
}

// Función para crear humo de copal
function initializeCopalSmoke() {
    const copalContainer = document.getElementById('copal-smoke');
    
    function createSmokeParticle() {
        const smoke = document.createElement('div');
        smoke.classList.add('smoke-particle');
        
        // Posición aleatoria en la base
        smoke.style.left = (45 + Math.random() * 10) + '%';
        smoke.style.animationDelay = Math.random() * 2 + 's';
        
        copalContainer.appendChild(smoke);
        
        setTimeout(() => {
            if (smoke.parentNode) {
                smoke.parentNode.removeChild(smoke);
            }
        }, 4000);
    }
    
    // Crear partículas de humo constantemente
    setInterval(createSmokeParticle, 300);
}

// Función para manejar las velas tradicionales
function initializeCandles() {
    const velas = document.querySelectorAll('.vela-tradicional');
    const calaveras = document.querySelectorAll('.calavera-azucar');
    let velasEncendidas = 0;
    
    // Inicializar velas
    velas.forEach((vela, index) => {
        vela.addEventListener('click', function() {
            if (!this.classList.contains('encendida')) {
                this.classList.add('encendida');
                velasEncendidas++;
                
                // Efectos de vibración en móviles
                if (navigator.vibrate) {
                    navigator.vibrate([100, 50, 100]);
                }
                
                // Mensaje cuando se encienden todas las velas
                if (velasEncendidas === velas.length) {
                    setTimeout(() => {
                        showNotification('🕯️ Las cuatro velas sagradas están encendidas. El camino hacia el Mictlán está iluminado 🕯️');
                    }, 500);
                }
                
                // Crear efecto sagrado alrededor de la vela
                createSacredLight(this);
                showNotification(`🕯️ Vela ${index + 1} encendida para guiar las almas digitales`);
            }
        });
        
        // Efecto hover
        vela.addEventListener('mouseenter', function() {
            if (!this.classList.contains('encendida')) {
                this.style.transform = 'scale(1.1) translateY(-5px)';
            }
        });
        
        vela.addEventListener('mouseleave', function() {
            if (!this.classList.contains('encendida')) {
                this.style.transform = '';
            }
        });
    });
    
    // Inicializar calaveras de azúcar
    calaveras.forEach((calavera, index) => {
        calavera.addEventListener('click', function() {
            const nombre = this.getAttribute('data-name');
            createSugarSkullEffect(this);
            showNotification(`💀 Has honrado la memoria de las computadoras ${nombre}. Que sus datos vivan eternamente 💀`);
        });
    });
}

// Función para crear luz sagrada alrededor de las velas
function createSacredLight(element) {
    const rect = element.getBoundingClientRect();
    const lightCount = 12;
    
    for (let i = 0; i < lightCount; i++) {
        const light = document.createElement('div');
        light.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top + rect.height/2}px;
            width: 6px;
            height: 6px;
            background: #FFD700;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            box-shadow: 0 0 10px #FFD700;
            animation: sacred-light 2s ease-out forwards;
        `;
        
        // Crear patrón circular sagrado
        const angle = (Math.PI * 2 * i) / lightCount;
        const distance = 60;
        const endX = rect.left + rect.width/2 + Math.cos(angle) * distance;
        const endY = rect.top + rect.height/2 + Math.sin(angle) * distance;
        
        light.style.setProperty('--end-x', endX + 'px');
        light.style.setProperty('--end-y', endY + 'px');
        
        document.body.appendChild(light);
        
        setTimeout(() => {
            if (light.parentNode) {
                light.parentNode.removeChild(light);
            }
        }, 2000);
    }
    
    // Agregar keyframes para efectos sagrados
    if (!document.getElementById('sacred-styles')) {
        const style = document.createElement('style');
        style.id = 'sacred-styles';
        style.textContent = `
            @keyframes sacred-light {
                0% {
                    transform: translate(0, 0) scale(0);
                    opacity: 1;
                    box-shadow: 0 0 5px #FFD700;
                }
                50% {
                    opacity: 1;
                    box-shadow: 0 0 20px #FFD700, 0 0 30px #FF8C00;
                }
                100% {
                    transform: translate(calc(var(--end-x) - ${rect.left + rect.width/2}px), calc(var(--end-y) - ${rect.top + rect.height/2}px)) scale(1.5);
                    opacity: 0;
                    box-shadow: 0 0 30px #FFD700;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Función para efectos de calaveras de azúcar
function createSugarSkullEffect(element) {
    const rect = element.getBoundingClientRect();
    const colors = ['#FFD700', '#FF8C00', '#E4007C', '#8B0084'];
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.textContent = '💀';
        particle.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top + rect.height/2}px;
            font-size: 1.5rem;
            color: ${color};
            pointer-events: none;
            z-index: 1000;
            animation: skull-explosion 1.5s ease-out forwards;
        `;
        
        const angle = (Math.PI * 2 * i) / 8;
        const distance = 80;
        const endX = rect.left + rect.width/2 + Math.cos(angle) * distance;
        const endY = rect.top + rect.height/2 + Math.sin(angle) * distance;
        
        particle.style.setProperty('--end-x', endX + 'px');
        particle.style.setProperty('--end-y', endY + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1500);
    }
    
    // Agregar keyframes para explosión de calaveras
    if (!document.getElementById('skull-styles')) {
        const style = document.createElement('style');
        style.id = 'skull-styles';
        style.textContent = `
            @keyframes skull-explosion {
                0% {
                    transform: translate(0, 0) scale(0) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    transform: translate(calc((var(--end-x) - ${rect.left + rect.width/2}px) * 0.5), calc((var(--end-y) - ${rect.top + rect.height/2}px) * 0.5)) scale(1.2) rotate(180deg);
                    opacity: 1;
                }
                100% {
                    transform: translate(calc(var(--end-x) - ${rect.left + rect.width/2}px), calc(var(--end-y) - ${rect.top + rect.height/2}px)) scale(0.5) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Función para manejar mensajes
function initializeMessages() {
    const messageForm = document.querySelector('.message-form');
    const messageText = document.getElementById('messageText');
    const authorName = document.getElementById('authorName');
    const addMessageBtn = document.getElementById('addMessage');
    const messagesDisplay = document.getElementById('messagesDisplay');
    
    addMessageBtn.addEventListener('click', function() {
        const message = messageText.value.trim();
        const author = authorName.value.trim() || 'Anónimo';
        
        if (message) {
            addMessage(message, author);
            messageText.value = '';
            authorName.value = '';
            
            showNotification('💌 Mensaje agregado a la ofrenda');
        } else {
            showNotification('Por favor escribe un mensaje', 'error');
        }
    });
    
    // Permitir envío con Enter (Ctrl/Cmd + Enter)
    messageText.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            addMessageBtn.click();
        }
    });
    
    function addMessage(message, author) {
        const messageCard = document.createElement('div');
        messageCard.classList.add('message-card');
        messageCard.style.opacity = '0';
        messageCard.style.transform = 'translateY(20px)';
        
        messageCard.innerHTML = `
            <p>"${message}"</p>
            <small>- ${author}</small>
        `;
        
        messagesDisplay.insertBefore(messageCard, messagesDisplay.firstChild);
        
        // Animación de entrada
        setTimeout(() => {
            messageCard.style.transition = 'all 0.5s ease';
            messageCard.style.opacity = '1';
            messageCard.style.transform = 'translateY(0)';
        }, 100);
        
        // Guardar en localStorage
        saveMessage(message, author);
    }
    
    // Guardar mensajes en localStorage
    function saveMessage(message, author) {
        let messages = JSON.parse(localStorage.getItem('ofrendaMessages') || '[]');
        messages.unshift({ message, author, timestamp: new Date().toISOString() });
        // Mantener solo los últimos 20 mensajes
        messages = messages.slice(0, 20);
        localStorage.setItem('ofrendaMessages', JSON.stringify(messages));
    }
    
    // Cargar mensajes guardados
    function loadSavedMessages() {
        const messages = JSON.parse(localStorage.getItem('ofrendaMessages') || '[]');
        messages.forEach(({ message, author }) => {
            addMessage(message, author);
        });
    }
    
    // Cargar mensajes al inicializar
    loadSavedMessages();
}

// Función para mostrar notificaciones tradicionales
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? 
            'linear-gradient(45deg, #DC143C, #E4007C)' : 
            'linear-gradient(45deg, #8B0084, #FF8C00)'};
        color: #FFF8DC;
        padding: 1.5rem 2rem;
        border-radius: 15px;
        border: 3px solid #FFD700;
        font-family: 'Cinzel', serif;
        font-weight: 600;
        z-index: 1001;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
        max-width: 350px;
        text-align: center;
        box-shadow: 0 15px 30px rgba(0,0,0,0.5);
        backdrop-filter: blur(10px);
    `;
    
    notification.innerHTML = `
        <div style="margin-bottom: 0.5rem; font-size: 1.5rem;">💀</div>
        ${message}
    `;
    document.body.appendChild(notification);
    
    // Mostrar notificación
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Ocultar después de 5 segundos
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Función para manejar la música de fondo
function initializeMusic() {
    const playBtn = document.getElementById('playMusic');
    const stopBtn = document.getElementById('stopMusic');
    const copalBtn = document.getElementById('encenderCopal');
    
    playBtn.addEventListener('click', function() {
        if (!musicPlaying) {
            playBackgroundMusic();
            playBtn.style.display = 'none';
            stopBtn.style.display = 'inline-block';
            musicPlaying = true;
            showNotification('🎵 Música ceremonial activada para honrar a los difuntos digitales');
        }
    });
    
    stopBtn.addEventListener('click', function() {
        if (musicPlaying) {
            stopBackgroundMusic();
            stopBtn.style.display = 'none';
            playBtn.style.display = 'inline-block';
            musicPlaying = false;
            showNotification('⏹️ Silencio sagrado restaurado');
        }
    });
    
    // Botón de copal virtual
    copalBtn.addEventListener('click', function() {
        encenderCopalVirtual();
        showNotification('🌿 Copal virtual encendido. El incienso sagrado purifica el altar digital');
    });
}

// Función para encender copal virtual
function encenderCopalVirtual() {
    const copalContainer = document.getElementById('copal-smoke');
    
    // Intensificar el humo por 30 segundos
    let intenseSmokeInterval = setInterval(() => {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const smoke = document.createElement('div');
                smoke.classList.add('smoke-particle');
                smoke.style.left = (40 + Math.random() * 20) + '%';
                smoke.style.background = 'rgba(34, 139, 34, 0.8)';
                smoke.style.animationDelay = Math.random() * 0.5 + 's';
                
                copalContainer.appendChild(smoke);
                
                setTimeout(() => {
                    if (smoke.parentNode) {
                        smoke.parentNode.removeChild(smoke);
                    }
                }, 4000);
            }, i * 100);
        }
    }, 200);
    
    // Detener humo intenso después de 30 segundos
    setTimeout(() => {
        clearInterval(intenseSmokeInterval);
    }, 30000);
}

// Función para reproducir música ambiente usando Web Audio API
function playBackgroundMusic() {
    try {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        // Crear tonos suaves y ambientales
        const notes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88]; // C4 to B4
        let currentNoteIndex = 0;
        
        function playNote() {
            if (!musicPlaying) return;
            
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(notes[currentNoteIndex], audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.5);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 3);
            
            currentNoteIndex = (currentNoteIndex + 1) % notes.length;
            
            if (musicPlaying) {
                setTimeout(playNote, 4000 + Math.random() * 2000);
            }
        }
        
        playNote();
    } catch (error) {
        console.log('Audio no disponible en este navegador');
        showNotification('Audio no disponible en este navegador', 'error');
    }
}

function stopBackgroundMusic() {
    musicPlaying = false;
    if (audioContext) {
        audioContext.close().then(() => {
            audioContext = null;
        });
    }
}

// Función para inicializar las tarjetas de memoria
function initializeMemoryCards() {
    const memoryCards = document.querySelectorAll('.memory-card');
    
    memoryCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            // Efecto de "recordar"
            this.style.transform = 'scale(1.1)';
            this.style.filter = 'brightness(1.3)';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.filter = '';
            }, 300);
            
            // Mostrar mensaje relacionado con el recuerdo
            const memories = [
                'Recordamos esos momentos de tensión cuando la pantalla se congelaba justo antes de guardar...',
                'Cada tecla presionada era una oportunidad de aprender algo nuevo.',
                'Los ratones que conocieron mil clicks y navegaron océanos de código.',
                'CDs que guardaron nuestros primeros proyectos como tesoros digitales.'
            ];
            
            showNotification(memories[index]);
        });
        
        // Animación de entrada escalonada
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Función para añadir interactividad a las flores
document.addEventListener('DOMContentLoaded', function() {
    const flowers = document.querySelectorAll('.flower');
    
    flowers.forEach(flower => {
        flower.addEventListener('click', function() {
            // Efecto de florecimiento
            this.style.transform = 'scale(1.5) rotate(360deg)';
            this.style.filter = 'brightness(1.5)';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.filter = '';
            }, 500);
            
            // Crear pétalos adicionales alrededor de la flor
            createFlowerPetals(this);
        });
    });
});

function createFlowerPetals(flower) {
    const rect = flower.getBoundingClientRect();
    const petals = ['🌸', '🌺', '🌼'];
    
    for (let i = 0; i < 6; i++) {
        const petal = document.createElement('div');
        petal.textContent = petals[Math.floor(Math.random() * petals.length)];
        petal.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top + rect.height/2}px;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 1000;
            opacity: 1;
            transition: all 2s ease-out;
        `;
        
        document.body.appendChild(petal);
        
        // Animación de dispersión
        setTimeout(() => {
            const angle = (Math.PI * 2 * i) / 6;
            const distance = 100;
            petal.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) rotate(720deg)`;
            petal.style.opacity = '0';
        }, 100);
        
        setTimeout(() => {
            if (petal.parentNode) {
                petal.parentNode.removeChild(petal);
            }
        }, 2100);
    }
}

// Función para limpiar recursos al cerrar la página
window.addEventListener('beforeunload', function() {
    if (petalsInterval) {
        clearInterval(petalsInterval);
    }
    if (audioContext) {
        audioContext.close();
    }
});

// Efecto de paralaje suave
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.altar');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Contador de almas visitantes (simulado)
function initializeVisitorCounter() {
    let visits = localStorage.getItem('ofrendaVisits') || 0;
    visits = parseInt(visits) + 1;
    localStorage.setItem('ofrendaVisits', visits);
    
    // Mostrar contador después de un momento
    setTimeout(() => {
        showNotification(`�️ Alma número ${visits} ha llegado al altar. Que encuentres paz en este lugar sagrado 🕯️`);
    }, 3000);
}

// Agregar funcionalidad para elementos del cempasúchil
document.addEventListener('DOMContentLoaded', function() {
    const cempasuchil = document.querySelectorAll('.flor-cempasuchil');
    
    cempasuchil.forEach(flor => {
        flor.addEventListener('click', function() {
            // Efecto de florecimiento del cempasúchil
            this.style.transform = 'scale(1.5) rotate(360deg)';
            this.style.filter = 'brightness(1.5) saturate(150%)';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.filter = '';
            }, 800);
            
            // Crear pétalos de cempasúchil
            createCempasuchilPetals(this);
            showNotification('🌼 El cempasúchil florece para guiar a las almas. Su aroma digital las conduce al hogar eterno');
        });
    });
});

function createCempasuchilPetals(flower) {
    const rect = flower.getBoundingClientRect();
    const petals = ['🌼', '🌻', '🌸'];
    
    for (let i = 0; i < 8; i++) {
        const petal = document.createElement('div');
        petal.textContent = petals[Math.floor(Math.random() * petals.length)];
        petal.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top + rect.height/2}px;
            font-size: 1.8rem;
            pointer-events: none;
            z-index: 1000;
            opacity: 1;
            transition: all 3s ease-out;
        `;
        
        document.body.appendChild(petal);
        
        // Animación de dispersión
        setTimeout(() => {
            const angle = (Math.PI * 2 * i) / 8;
            const distance = 120;
            petal.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) rotate(720deg)`;
            petal.style.opacity = '0';
        }, 100);
        
        setTimeout(() => {
            if (petal.parentNode) {
                petal.parentNode.removeChild(petal);
            }
        }, 3100);
    }
}

// Inicializar contador cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializeVisitorCounter, 2000);
});