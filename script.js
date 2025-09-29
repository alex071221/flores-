document.addEventListener('DOMContentLoaded', () => {
    const showGiftBtn = document.getElementById('show-gift-btn');
    const initialScreen = document.getElementById('initial-screen');
    const giftScreen = document.getElementById('gift-screen');
    const specialMessage = document.getElementById('special-message'); // Lo mantenemos para referencia
    const tulipElement = document.getElementById('realistic-tulip');
    const finalMessage = document.getElementById('final-message');
    const starsContainer = document.getElementById('shooting-stars-container');
    const petals = document.querySelectorAll('#realistic-tulip .tulip-bud .petal');

    // --- LÓGICA DE ESTRELLAS FUGAZES ---
    function createShootingStar(delay) {
        const star = document.createElement('div');
        star.classList.add('star');
        const startX = Math.random() * 80 + 10;
        star.style.left = `${startX}vw`;
        const duration = Math.random() * 8 + 12;
        star.style.animation = `shoot ${duration}s linear ${delay}s infinite`;
        starsContainer.appendChild(star);
    }
    // Crea 5 estrellas con retraso para que aparezcan lentamente
    for (let i = 0; i < 5; i++) {
        createShootingStar(i * 5); 
    }

    // --- CONFIGURACIÓN DE PÉTALOS (Para realismo) ---
    const petalAnimations = [
        { initialRotate: -30, initialTranslateX: -10, initialTranslateY: 0, finalRotate: -20, finalTranslateX: -15, finalTranslateY: -5 },
        { initialRotate: 30, initialTranslateX: 10, initialTranslateY: 0, finalRotate: 20, finalTranslateX: 15, finalTranslateY: -5 },
        { initialRotate: -90, initialTranslateX: -10, initialTranslateY: 0, finalRotate: -60, finalTranslateX: -20, finalTranslateY: -10 },
        { initialRotate: 90, initialTranslateX: 10, initialTranslateY: 0, finalRotate: 60, finalTranslateX: 20, finalTranslateY: -10 },
        { initialRotate: -150, initialTranslateX: -10, initialTranslateY: 0, finalRotate: -120, finalTranslateX: -15, finalTranslateY: -5 },
        { initialRotate: 150, initialTranslateX: 10, initialTranslateY: 0, finalRotate: 120, finalTranslateX: 15, finalTranslateY: -5 }
    ];

    // Asigna las variables CSS (rotaciones iniciales y finales) para cada pétalo
    petals.forEach((petal, index) => {
        const anim = petalAnimations[index];
        petal.style.setProperty('--initial-rotate', `${anim.initialRotate}deg`);
        petal.style.setProperty('--initial-translate-x', `${anim.initialTranslateX}px`);
        petal.style.setProperty('--initial-translate-y', `${anim.initialTranslateY}px`);
        petal.style.setProperty('--final-rotate', `${anim.finalRotate}deg`);
        petal.style.setProperty('--final-translate-x', `${anim.finalTranslateX}px`);
        petal.style.setProperty('--final-translate-y', `${anim.finalTranslateY}px`);
        
        // Colocación inicial de los pétalos (cerrados)
        petal.style.transform = `translate(${anim.initialTranslateX}px, ${anim.initialTranslateY}px) rotate(${anim.initialRotate}deg) scale(0.8)`;
        petal.style.opacity = '0';
    });


    // --- MANEJADOR DEL BOTÓN PRINCIPAL ---
    showGiftBtn.addEventListener('click', () => {
        
        initialScreen.classList.remove('active');
        
        // Transición de pantalla de 3 segundos
        setTimeout(() => {
            giftScreen.classList.add('active');
            
            // 1. Hace visible el contenedor del tulipán
            tulipElement.style.opacity = '1';

            // 2. Inicia la animación de crecimiento principal
            tulipElement.classList.add('grow-animation');

            // 3. Controla la animación de apertura de pétalos con retrasos individuales
            const petalAnimationDelayBase = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--animation-delay-petals'));
            
            petals.forEach((petal, index) => {
                // Cada pétalo se abre con un pequeño retraso secuencial de 300ms
                petal.style.animationDelay = `${petalAnimationDelayBase + (index * 0.3)}s`;
            });
            
            // 4. Muestra el mensaje final
            // Calcula el tiempo total de la animación más larga (pétalos) + margen
            const totalAnimationTime = 
                parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--animation-delay-petals')) * 1000 + 
                (petals.length * 300) + 
                parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--animation-duration-petals')) * 1000 + 
                2000; 

            setTimeout(() => {
                finalMessage.classList.remove('hidden');
            }, totalAnimationTime); 

        }, 3000); // Retraso para la transición inicial de pantalla
    });
});