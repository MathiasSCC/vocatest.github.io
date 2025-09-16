const funFacts = [
    "Los test vocacionales modernos tienen una precisión del 85% en la predicción de satisfacción laboral.",
    "Las personas que eligen carreras alineadas con sus intereses son 3 veces más felices en el trabajo.",
    "El 70% de los estudiantes cambian de carrera al menos una vez durante sus estudios.",
    "Las habilidades blandas son tan importantes como las técnicas en el éxito profesional.",
    "El mercado laboral cambia constantemente, surgiendo nuevas profesiones cada año."
];

let currentQuestion = 0;
let answers = [];
let categoryScores = {
    ciencias_salud: 0,
    stem_tecnico: 0,
    investigacion_cientifica: 0,
    creativo_artistico: 0,
    comunicacion_medios: 0,
    socio_humanistico: 0,
    empresarial_economico: 0,
    gestion_servicios: 0
};

// Variables para mantener estado de resultados
let testCompleted = false;
let lastResults = null;

function initializeTest() {
    // Verificar si venimos de una página de detalles de carrera
    const urlParams = new URLSearchParams(window.location.search);
    const fromCareerDetail = urlParams.get('from_career_detail');
    
    if (fromCareerDetail === 'true' && testCompleted && lastResults) {
        // Mostrar resultados guardados sin reiniciar el test
        showSavedResults();
    } else {
        // Inicializar test normalmente
        loadQuestion();
    }
    
    updateFunFact();
}

function loadQuestion() {
    const question = testQuestions[currentQuestion];
    const questionCard = document.getElementById('question-card');
    
    // Animate out
    questionCard.style.opacity = '0';
    questionCard.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        document.getElementById('question-number').textContent = `Pregunta ${currentQuestion + 1}`;
        document.getElementById('question-text').textContent = question.question;
        
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.innerHTML = `<div class="option-text">${option.text}</div>`;
            optionDiv.onclick = () => selectOption(index);
            optionsContainer.appendChild(optionDiv);
        });
        
        // Restore previous selection if exists
        if (answers[currentQuestion] !== undefined) {
            const options = document.querySelectorAll('.option');
            options[answers[currentQuestion]].classList.add('selected');
        }
        
        // Animate in
        questionCard.style.opacity = '1';
        questionCard.style.transform = 'translateY(0)';
        
        updateProgress();
        updateNavigation();
        updateCategoryProgress();
        updateFunFact();
    }, 300);
}

function selectOption(optionIndex) {
    const options = document.querySelectorAll('.option');
    options.forEach(option => option.classList.remove('selected'));
    options[optionIndex].classList.add('selected');
    
    // Remove previous answer from scores if exists
    if (answers[currentQuestion] !== undefined) {
        const prevOption = testQuestions[currentQuestion].options[answers[currentQuestion]];
        categoryScores[prevOption.category]--;
    }
    
    // Add new answer to scores
    const selectedOption = testQuestions[currentQuestion].options[optionIndex];
    categoryScores[selectedOption.category]++;
    
    answers[currentQuestion] = optionIndex;
    document.getElementById('next-btn').disabled = false;
    
    updateCategoryProgress();
}

function nextQuestion() {
    if (answers[currentQuestion] === undefined) return;
    
    if (currentQuestion < testQuestions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        // Remove current answer from scores
        if (answers[currentQuestion] !== undefined) {
            const selectedOption = testQuestions[currentQuestion].options[answers[currentQuestion]];
            categoryScores[selectedOption.category]--;
        }
        
        currentQuestion--;
        loadQuestion();
    }
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / testQuestions.length) * 100;
    document.getElementById('progress-bar').style.width = progress + '%';
    document.getElementById('progress-text').textContent = `Pregunta ${currentQuestion + 1} de ${testQuestions.length}`;
    
    // Update completion circle
    const completionPercentage = Math.round(((currentQuestion + (answers[currentQuestion] !== undefined ? 1 : 0)) / testQuestions.length) * 100);
    document.getElementById('completion-circle').textContent = completionPercentage + '%';
}

function updateNavigation() {
    document.getElementById('prev-btn').disabled = currentQuestion === 0;
    document.getElementById('next-btn').disabled = answers[currentQuestion] === undefined;
    
    if (currentQuestion === testQuestions.length - 1) {
        document.getElementById('next-btn').textContent = 'Ver Resultados';
    } else {
        document.getElementById('next-btn').textContent = 'Siguiente';
    }
}

function updateCategoryProgress() {
    const totalAnswered = Object.values(categoryScores).reduce((a, b) => a + b, 0);
    const maxPossible = Math.max(1, totalAnswered); // Avoid division by zero
    
    // Update category bars
    Object.keys(categoryScores).forEach(category => {
        const percentage = totalAnswered > 0 ? (categoryScores[category] / maxPossible) * 100 : 0;
        const fill = document.getElementById(`${category}-fill`);
        const count = document.getElementById(`${category}-count`);
        
        if (fill) fill.style.width = percentage + '%';
        if (count) count.textContent = categoryScores[category];
    });
}

function updateFunFact() {
    const funFactElement = document.getElementById('fun-fact');
    if (funFactElement) {
        const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
        funFactElement.innerHTML = `<p>${randomFact}</p>`;
    }
}

// Función para determinar el/los perfiles ganadores
function determineDominantProfiles() {
    const scores = Object.values(categoryScores);
    const maxScore = Math.max(...scores);
    const totalQuestions = testQuestions.length;
    
    // Calcular el porcentaje de cada perfil
    const percentages = {};
    Object.keys(categoryScores).forEach(category => {
        percentages[category] = (categoryScores[category] / totalQuestions) * 100;
    });
    
    // Encontrar todos los perfiles que están cerca del máximo (dentro de un 15%)
    const threshold = maxScore * 0.85;
    const dominantCategories = Object.keys(categoryScores).filter(
        key => categoryScores[key] >= threshold
    );
    
    // Si hay un claro ganador (diferencia > 20% con el segundo)
    if (dominantCategories.length === 1) {
        const sortedScores = Object.values(categoryScores).sort((a, b) => b - a);
        if (sortedScores[0] - sortedScores[1] > totalQuestions * 0.2) {
            return {
                profiles: dominantCategories,
                isClearWinner: true,
                percentages: percentages
            };
        }
    }
    
    return {
        profiles: dominantCategories,
        isClearWinner: false,
        percentages: percentages
    };
}

function showResults() {
    const result = determineDominantProfiles();
    
    // Guardar resultados y marcar test como completado
    testCompleted = true;
    lastResults = result;
    
    displayResults(result);
}

function showSavedResults() {
    // Mostrar resultados guardados sin recalcular
    if (lastResults) {
        displayResults(lastResults);
    }
}

function displayResults(result) {
    const dominantCategories = result.profiles;
    
    document.getElementById('test-container').style.display = 'none';
    document.getElementById('results-container').style.display = 'block';
    
    // Hide side panels on results
    document.getElementById('left-panel').style.display = 'none';
    document.getElementById('right-panel').style.display = 'none';
    
    // Hacer que el main layout ocupe toda la pantalla
    document.getElementsByClassName('main-layout')[0].style.gridTemplateColumns = '1fr';
    
    // Mostrar perfil(es) dominante(s)
    if (dominantCategories.length === 1) {
        const profile = careerProfiles[dominantCategories[0]];
        document.getElementById('result-title').textContent = profile.title;
        document.getElementById('result-description').textContent = profile.description;
    } else {
        // Múltiples perfiles dominantes
        document.getElementById('result-title').textContent = "Perfil Multidisciplinario";
        document.getElementById('result-description').textContent = 
            "Tus intereses y habilidades se distribuyen en varias áreas. Eres una persona versátil " +
            "con capacidad para integrar diferentes perspectivas. Esta combinación única te permite " +
            "abordar problemas desde múltiples ángulos y adaptarte a diversos entornos profesionales.";
    }
    
    // Show statistics for all profiles
    const statsContainer = document.getElementById('result-stats');
    statsContainer.innerHTML = '';
    
    const totalQuestions = testQuestions.length;
    Object.keys(categoryScores).forEach(category => {
        const percentage = Math.round(result.percentages[category]);
        const isDominant = dominantCategories.includes(category);
        
        const statCard = document.createElement('div');
        statCard.className = `stat-card ${isDominant ? 'dominant' : ''}`;
        statCard.innerHTML = `
            <h4>${careerProfiles[category].title}</h4>
            <div class="stat-percentage">${percentage}%</div>
            <div class="stat-bar">
                <div class="stat-bar-fill" style="width: ${percentage}%"></div>
            </div>
        `;
        statsContainer.appendChild(statCard);
    });
    
    // Show career suggestions with improved click functionality
    const careerList = document.getElementById('career-list');
    careerList.innerHTML = '';
    
    let combinedCareers = [];
    if (dominantCategories.length === 1) {
        combinedCareers = careerProfiles[dominantCategories[0]].careers;
    } else {
        // Combinar carreras de todos los perfiles dominantes, eliminando duplicados
        dominantCategories.forEach(category => {
            careerProfiles[category].careers.forEach(career => {
                if (!combinedCareers.includes(career)) {
                    combinedCareers.push(career);
                }
            });
        });
        
        // Ordenar carreras alfabéticamente
        combinedCareers.sort();
    }
    
    // Mostrar carreras con funcionalidad mejorada
    combinedCareers.forEach((career, index) => {
        const careerItem = document.createElement('div');
        careerItem.className = 'career-item clickable-career';
        careerItem.textContent = career;
        careerItem.style.animationDelay = `${index * 0.1}s`;
        
        // Add click functionality
        careerItem.addEventListener('click', function() {
            // Construir URL con parámetro para indicar que venimos del test
            const careerDetailUrl = `career_detail_interface.html?career=${encodeURIComponent(career)}&from_test=true`;
            window.location.href = careerDetailUrl;
        });
        
        careerList.appendChild(careerItem);
    });
    
    // Show recommendations with improved design
    const recommendationList = document.getElementById('recommendation-list');
    recommendationList.innerHTML = '';
    
    let combinedRecommendations = [];
    if (dominantCategories.length === 1) {
        combinedRecommendations = careerProfiles[dominantCategories[0]].recommendations;
    } else {
        // Combinar recomendaciones de todos los perfiles dominantes
        dominantCategories.forEach(category => {
            careerProfiles[category].recommendations.forEach(recommendation => {
                if (!combinedRecommendations.includes(recommendation)) {
                    combinedRecommendations.push(recommendation);
                }
            });
        });
    }
    
    combinedRecommendations.forEach((recommendation, index) => {
        const recommendationItem = document.createElement('div');
        recommendationItem.className = 'recommendation-item';
        recommendationItem.style.animationDelay = `${index * 0.1}s`;
        recommendationItem.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${recommendation}</span>
        `;
        recommendationList.appendChild(recommendationItem);
    });

    // Agregar funcionalidad mejorada
    addPDFButton();
    
    // Mostrar mensaje especial para perfiles múltiples
    if (dominantCategories.length > 1) {
        const multipleProfilesInfo = document.createElement('div');
        multipleProfilesInfo.className = 'multiple-profiles-info';
        multipleProfilesInfo.innerHTML = `
            <div class="info-box">
                <h3>🎯 Tienes un perfil multidisciplinario</h3>
                <p>Tus resultados muestran afinidad con ${dominantCategories.length} áreas diferentes. 
                Esto es una ventaja en el mundo actual, donde las carreras más demandadas suelen 
                requerir combinaciones de habilidades.</p>
                <p><strong>Considera:</strong></p>
                <ul>
                    <li>Carreras interdisciplinarias que combinen tus áreas de interés</li>
                    <li>Dobles titulaciones o especializaciones posteriores</li>
                    <li>Campos emergentes que requieran perspectivas múltiples</li>
                    <li>Roles que permitan aplicar conocimientos diversos</li>
                </ul>
            </div>
        `;
        
        // Insertar antes de la sección de carreras
        const careerSection = document.querySelector('.career-section');
        careerSection.parentNode.insertBefore(multipleProfilesInfo, careerSection);
    }

    // Animate stats bars after a short delay
    setTimeout(() => {
        const statBars = document.querySelectorAll('.stat-bar-fill');
        statBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }, 500);
}

function restartTest() {
    // Resetear todas las variables
    currentQuestion = 0;
    answers = [];
    testCompleted = false;
    lastResults = null;
    
    // Reiniciar puntajes para los 8 perfiles
    categoryScores = {
        ciencias_salud: 0,
        stem_tecnico: 0,
        investigacion_cientifica: 0,
        creativo_artistico: 0,
        comunicacion_medios: 0,
        socio_humanistico: 0,
        empresarial_economico: 0,
        gestion_servicios: 0
    };
    
    // Limpiar URL de parámetros
    const url = new URL(window.location);
    url.search = '';
    window.history.replaceState({}, document.title, url);
    
    // Remover elementos dinámicos
    const multipleProfilesInfo = document.querySelector('.multiple-profiles-info');
    if (multipleProfilesInfo) {
        multipleProfilesInfo.remove();
    }
    
    const pdfButton = document.querySelector('.download-pdf-btn');
    if (pdfButton) {
        pdfButton.remove();
    }
    
    // Mostrar test container y ocultar resultados
    document.getElementById('test-container').style.display = 'block';
    document.getElementById('results-container').style.display = 'none';
    document.getElementById('left-panel').style.display = 'block';
    document.getElementById('right-panel').style.display = 'block';

    // Restaurar grid layout original
    document.getElementsByClassName('main-layout')[0].style.gridTemplateColumns = '1fr 800px 1fr';
    
    // Cargar primera pregunta
    loadQuestion();
}

// Función mejorada para agregar el botón PDF
function addPDFButton() {
    const actionButtons = document.querySelector('.action-buttons');
    if (actionButtons && !document.querySelector('.download-pdf-btn')) {
        const pdfButton = document.createElement('button');
        pdfButton.className = 'action-btn download-pdf-btn';
        pdfButton.innerHTML = '<i class="fas fa-download"></i> Descargar Resultados PDF';
        pdfButton.onclick = generatePDF;
        pdfButton.style.cssText = `
            background: linear-gradient(135deg, #720137, #5e1d3e);
            color: white;
            border: none;
        `;
        
        // Insertar antes del botón de reiniciar
        const restartBtn = actionButtons.querySelector('.action-btn.secondary');
        actionButtons.insertBefore(pdfButton, restartBtn);
    }
}

// Mejorar la navegación desde páginas de detalles de carrera
function handleCareerDetailReturn() {
    // Esta función se puede llamar desde career_detail_interface.html
    window.addEventListener('message', function(event) {
        if (event.data && event.data.type === 'returnToResults') {
            // Mostrar resultados guardados
            if (testCompleted && lastResults) {
                showSavedResults();
            }
        }
    });
}

// CSS adicional mejorado
const additionalStyles = `
    .career-item {
        animation: fadeInUp 0.6s ease-out both;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .recommendation-item {
        animation: slideInLeft 0.6s ease-out both;
    }
    
    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .stat-card {
        animation: zoomIn 0.5s ease-out both;
    }
    
    @keyframes zoomIn {
        from {
            opacity: 0;
            transform: scale(0.8);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    .multiple-profiles-info {
        animation: bounceIn 0.8s ease-out;
    }
    
    @keyframes bounceIn {
        0% {
            opacity: 0;
            transform: scale(0.3);
        }
        50% {
            opacity: 1;
            transform: scale(1.05);
        }
        70% {
            transform: scale(0.95);
        }
        100% {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    .clickable-career:hover {
        animation: pulse 0.6s ease-in-out;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
    
    .loading-shimmer {
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
    }
    
    @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
    }
`;

// Agregar estilos adicionales
if (!document.getElementById('enhanced-test-styles')) {
    const styleElement = document.createElement('style');
    styleElement.id = 'enhanced-test-styles';
    styleElement.textContent = additionalStyles;
    document.head.appendChild(styleElement);
}

// Función para manejar el historial del navegador
function setupBrowserNavigation() {
    // Escuchar cambios en el historial
    window.addEventListener('popstate', function(event) {
        if (event.state && event.state.showResults && testCompleted) {
            showSavedResults();
        } else if (!testCompleted) {
            // Si no hay test completado, mantener en la página del test
            initializeTest();
        }
    });
    
    // Agregar estado al historial cuando se muestran resultados
    if (testCompleted) {
        const state = { showResults: true };
        history.pushState(state, 'Resultados del Test Vocacional', window.location.pathname + '?results=true');
    }
}

// Función para mejorar la experiencia de carga
function addLoadingStates() {
    const careerItems = document.querySelectorAll('.career-item');
    careerItems.forEach(item => {
        item.addEventListener('click', function() {
            // Agregar estado de carga
            this.style.opacity = '0.7';
            this.style.transform = 'scale(0.98)';
            this.innerHTML += ' <i class="fas fa-spinner fa-spin" style="margin-left: 10px;"></i>';
            
            // Prevenir múltiples clics
            this.style.pointerEvents = 'none';
        });
    });
}

// Función para optimizar animaciones
function optimizeAnimations() {
    // Reducir animaciones si el usuario prefiere menos movimiento
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const style = document.createElement('style');
        style.textContent = `
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Función para manejar errores de navegación
function handleNavigationErrors() {
    window.addEventListener('error', function(event) {
        console.warn('Error en la navegación:', event.error);
        
        // Si hay un error y tenemos resultados guardados, mostrarlos
        if (testCompleted && lastResults) {
            showSavedResults();
        }
    });
}

// Función mejorada para el manejo de URLs
function handleURLParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const fromCareerDetail = urlParams.get('from_career_detail');
    const showResults = urlParams.get('results');
    
    if (fromCareerDetail === 'true' && testCompleted && lastResults) {
        // Limpiar parámetros de la URL
        const cleanUrl = window.location.pathname + '?results=true';
        window.history.replaceState({ showResults: true }, '', cleanUrl);
        showSavedResults();
        return true;
    } else if (showResults === 'true' && testCompleted && lastResults) {
        showSavedResults();
        return true;
    }
    
    return false;
}

// Función para mejorar la accesibilidad
function enhanceAccessibility() {
    // Agregar roles ARIA apropiados
    const careerItems = document.querySelectorAll('.career-item');
    careerItems.forEach((item, index) => {
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-label', `Ver detalles de ${item.textContent}`);
        
        // Manejar navegación con teclado
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Mejorar navegación con tab
    const recommendations = document.querySelectorAll('.recommendation-item');
    recommendations.forEach(item => {
        item.setAttribute('tabindex', '0');
    });
}

// Función principal de inicialización mejorada
function initializeEnhancedTest() {
    // Verificar si necesitamos mostrar resultados guardados
    if (!handleURLParameters()) {
        loadQuestion();
    }
    
    updateFunFact();
    setupBrowserNavigation();
    optimizeAnimations();
    handleNavigationErrors();
    
    // Agregar eventos para mejorar UX
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden && testCompleted && lastResults) {
            // Re-mostrar resultados si la página vuelve a estar visible
            const resultsContainer = document.getElementById('results-container');
            if (resultsContainer.style.display === 'block') {
                enhanceAccessibility();
                addLoadingStates();
            }
        }
    });
}

// Sobrescribir función original de inicialización
function initializeTest() {
    initializeEnhancedTest();
}

// Initialize test when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeTest();
    
    // Agregar listener para cuando se muestren los resultados
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
                const resultsContainer = document.getElementById('results-container');
                if (resultsContainer && resultsContainer.style.display === 'block') {
                    setTimeout(() => {
                        enhanceAccessibility();
                        addLoadingStates();
                    }, 100);
                }
            }
        });
    });
    
    const resultsContainer = document.getElementById('results-container');
    if (resultsContainer) {
        observer.observe(resultsContainer, { attributes: true });
    }
});