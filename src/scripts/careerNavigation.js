/**
 * Career Detail Interface Scripts
 * VocaTest - Vocational Test Application
 */

// Global variables
let currentCareerData = null;

/**
 * Get career parameter from URL
 * @returns {string|null} Career name from URL parameter
 */
function getCareerFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('career');
}

/**
 * Get results parameter from URL to determine return destination
 * @returns {boolean} Whether to return to results or test
 */
function shouldReturnToResults() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('from') === 'results';
}

/**
 * Load and display career detail information
 * @param {string} careerName - Name of the career to load
 */
function loadCareerDetail(careerName) {
    const career = careerDetails[careerName];
    
    if (!career) {
        console.error('Career not found:', careerName);
        displayCareerNotFound(careerName);
        return;
    }

    currentCareerData = career;
    renderCareerDetail(career);
}

/**
 * Display error message when career is not found
 * @param {string} careerName - Name of the career that wasn't found
 */
function displayCareerNotFound(careerName) {
    const container = document.getElementById('careerDetailContainer');
    container.innerHTML = `
        <div style="text-align: center; padding: 50px; background: white; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
            <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: #710137; margin-bottom: 20px;"></i>
            <h2 style="color: #710137; margin-bottom: 15px;">Carrera no encontrada</h2>
            <p style="color: #666; margin-bottom: 30px;">La carrera "${careerName}" no está disponible en nuestro sistema.</p>
            <a href="${getReturnURL()}" class="back-button">
                <i class="fas fa-arrow-left"></i>
                Volver
            </a>
        </div>
    `;
}

/**
 * Get the appropriate return URL based on context
 * @returns {string} URL to return to
 */
function getReturnURL() {
    return shouldReturnToResults() ? 'test.html#results' : 'test.html';
}

/**
 * Render the complete career detail interface
 * @param {Object} career - Career data object
 */
function renderCareerDetail(career) {
    const container = document.getElementById('careerDetailContainer');
    const returnText = shouldReturnToResults() ? 'Volver a resultados' : 'Volver al test';

    container.innerHTML = `
        <a href="${getReturnURL()}" class="back-button">
            <i class="fas fa-arrow-left"></i>
            ${returnText}
        </a>

        <div class="career-header">
            <button class="pdf-download-btn" onclick="generateCareerPDF()">
                <i class="fas fa-download"></i>
                Descargar PDF
            </button>
            <h1>${career.title}</h1>
            <div class="subtitle">${career.subtitle}</div>
            <p class="description">${career.description}</p>
        </div>

        <div class="quick-info-section">
            <div class="quick-info-card">
                <h3><i class="fas fa-graduation-cap"></i>Duración de Estudios</h3>
                <div class="duration-value">${career.careerPath.duration}</div>
                <ul class="career-path-stages">
                    ${career.careerPath.stages.map(stage => `<li>${stage}</li>`).join('')}
                </ul>
            </div>

            <div class="quick-info-card">
                <h3><i class="fas fa-dollar-sign"></i>Rango Salarial</h3>
                <div class="salary-info">
                    <div class="salary-range">
                        <span>Inicial:</span>
                        <span class="salary-amount">${career.salaryRange.entry}</span>
                    </div>
                    <div class="salary-range">
                        <span>Con Experiencia:</span>
                        <span class="salary-amount">${career.salaryRange.experienced}</span>
                    </div>
                    <div class="salary-note">${career.salaryRange.note}</div>
                </div>
            </div>

            <div class="quick-info-card">
                <h3><i class="fas fa-link"></i>Carreras Relacionadas</h3>
                <div class="related-careers-grid">
                    ${career.relatedCareers.map(relatedCareer => `
                        <button class="career-tag" onclick="loadRelatedCareer('${relatedCareer}')">
                            ${relatedCareer}
                        </button>
                    `).join('')}
                </div>
            </div>
        </div>

        <div class="content-grid">
            <div class="card">
                <h2><i class="fas fa-briefcase"></i>Áreas de Trabajo</h2>
                <div class="work-areas-grid">
                    ${career.workAreas.map(area => `
                        <div class="work-area">
                            <i class="fas ${area.icon}"></i>
                            <h4>${area.name}</h4>
                            <p>${area.description}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="card">
                <h2><i class="fas fa-star"></i>Habilidades Clave</h2>
                ${career.keySkills.map(skill => `
                    <div class="skill-item">
                        <div class="skill-header">
                            <span class="skill-name">${skill.skill}</span>
                            <span class="skill-percentage">${skill.level}%</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-fill" style="width: ${skill.level}%"></div>
                        </div>
                        <div class="skill-description">${skill.description}</div>
                    </div>
                `).join('')}
            </div>

            <div class="card full-width-card">
                <h2><i class="fas fa-heart"></i>${career.emotionalProfile.title}</h2>
                <div class="traits-list">
                    ${career.emotionalProfile.traits.map(trait => `
                        <div class="trait-item">
                            <i class="fas fa-check-circle"></i>
                            <span>${trait}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>

        <div class="curiosity-card">
            <h3><i class="fas fa-lightbulb"></i>Dato Curioso</h3>
            <p>${career.curiosFact}</p>
        </div>
    `;

    // Initialize animations and interactions
    initializeCareerDetail();
}

/**
 * Initialize career detail animations and interactions
 */
function initializeCareerDetail() {
    // Animate skill bars with staggered delay
    setTimeout(() => {
        const skillBars = document.querySelectorAll('.skill-fill');
        skillBars.forEach((bar, index) => {
            const width = bar.style.width;
            bar.style.width = '0%';
            
            setTimeout(() => {
                bar.style.width = width;
            }, 100 + (index * 150)); // Staggered animation
        });
    }, 300);

    // Add hover effects to work areas
    const workAreas = document.querySelectorAll('.work-area');
    workAreas.forEach(area => {
        area.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        area.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add scroll animations
    addScrollAnimations();
}

/**
 * Add scroll-based animations to elements
 */
function addScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and major sections
    const elementsToAnimate = document.querySelectorAll('.card, .quick-info-card, .curiosity-card');
    elementsToAnimate.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

/**
 * Load a related career and update the interface
 * @param {string} careerName - Name of the related career to load
 */
function loadRelatedCareer(careerName) {
    // Add loading state
    const container = document.getElementById('careerDetailContainer');
    container.style.opacity = '0.5';
    container.style.pointerEvents = 'none';

    // Simulate loading delay for smooth transition
    setTimeout(() => {
        loadCareerDetail(careerName);
        
        // Update URL without page reload
        const newURL = `career_detail_interface.html?career=${encodeURIComponent(careerName)}&from=results`;
        window.history.pushState({}, '', newURL);
        
        // Restore container state
        container.style.opacity = '1';
        container.style.pointerEvents = 'auto';
        
        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
}

/**
 * Generate PDF document for current career
 */
function generateCareerPDF() {
    if (!currentCareerData) {
        console.error('No career data available for PDF generation');
        return;
    }

    // Show loading overlay
    showPDFLoadingOverlay();

    // Use setTimeout to allow UI to update before heavy PDF generation
    setTimeout(() => {
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            // Set up PDF styling
            const primaryColor = [113, 1, 55]; // #710137
            const secondaryColor = [94, 29, 62]; // #5e1d3e
            const textColor = [51, 51, 51]; // #333
            const lightGray = [248, 249, 250]; // #f8f9fa

            let yPosition = 20;
            const pageWidth = doc.internal.pageSize.width;
            const margin = 20;
            const contentWidth = pageWidth - (margin * 2);

            // Helper function to add text with word wrapping
            function addWrappedText(text, x, y, maxWidth, fontSize = 10) {
                doc.setFontSize(fontSize);
                const lines = doc.splitTextToSize(text, maxWidth);
                doc.text(lines, x, y);
                return y + (lines.length * (fontSize * 0.4));
            }

            // Header with gradient effect simulation
            doc.setFillColor(...primaryColor);
            doc.rect(0, 0, pageWidth, 60, 'F');

            // Title
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(24);
            doc.setFont('helvetica', 'bold');
            doc.text(currentCareerData.title, pageWidth / 2, 15, { align: 'center' });
            
            // Subtitle
            doc.setFontSize(14);  
            doc.setFont('helvetica', 'normal');
            doc.text(currentCareerData.subtitle, pageWidth / 2, 25, { align: 'center' });
            
            // Description
            doc.setFontSize(10);
            yPosition = addWrappedText(currentCareerData.description, margin, 35, contentWidth, 10);
            
            yPosition = 70;
            doc.setTextColor(...textColor);

            // Quick Info Section
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...primaryColor);
            doc.text('Información Rápida', margin, yPosition);
            yPosition += 10;

            // Duration
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.text('Duración de Estudios:', margin, yPosition);
            yPosition += 5;
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(...textColor);
            doc.text(currentCareerData.careerPath.duration, margin, yPosition);
            yPosition += 8;

            currentCareerData.careerPath.stages.forEach(stage => {
                doc.setFontSize(9);
                yPosition = addWrappedText(`• ${stage}`, margin + 5, yPosition, contentWidth - 5, 9);
                yPosition += 2;
            });

            yPosition += 5;

            // Salary Range
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...primaryColor);
            doc.text('Rango Salarial:', margin, yPosition);
            yPosition += 5;
            
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(...textColor);
            doc.text(`Inicial: ${currentCareerData.salaryRange.entry}`, margin, yPosition);
            yPosition += 5;
            doc.text(`Con Experiencia: ${currentCareerData.salaryRange.experienced}`, margin, yPosition);
            yPosition += 5;
            doc.setFontSize(9);
            yPosition = addWrappedText(currentCareerData.salaryRange.note, margin, yPosition, contentWidth, 9);
            yPosition += 10;

            // Related Careers
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...primaryColor);
            doc.text('Carreras Relacionadas:', margin, yPosition);
            yPosition += 5;
            
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(...textColor);
            const relatedCareersText = currentCareerData.relatedCareers.join(', ');
            yPosition = addWrappedText(relatedCareersText, margin, yPosition, contentWidth, 10);
            yPosition += 15;

            // Check if we need a new page
            if (yPosition > 250) {
                doc.addPage();
                yPosition = 20;
            }

            // Work Areas
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...primaryColor);
            doc.text('Áreas de Trabajo', margin, yPosition);
            yPosition += 10;

            currentCareerData.workAreas.forEach(area => {
                doc.setFontSize(11);
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(...textColor);
                doc.text(area.name, margin, yPosition);
                yPosition += 5;
                
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(9);
                yPosition = addWrappedText(area.description, margin + 5, yPosition, contentWidth - 5, 9);
                yPosition += 8;
            });

            yPosition += 5;

            // Check if we need a new page
            if (yPosition > 220) {
                doc.addPage();
                yPosition = 20;
            }

            // Key Skills
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...primaryColor);
            doc.text('Habilidades Clave', margin, yPosition);
            yPosition += 10;

            currentCareerData.keySkills.forEach(skill => {
                doc.setFontSize(10);
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(...textColor);
                doc.text(`${skill.skill} (${skill.level}%)`, margin, yPosition);
                yPosition += 4;
                
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(9);
                yPosition = addWrappedText(skill.description, margin + 5, yPosition, contentWidth - 5, 9);
                yPosition += 8;
            });

            yPosition += 5;

            // Check if we need a new page
            if (yPosition > 200) {
                doc.addPage();
                yPosition = 20;
            }

            // Emotional Profile
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...primaryColor);
            doc.text(currentCareerData.emotionalProfile.title, margin, yPosition);
            yPosition += 10;

            currentCareerData.emotionalProfile.traits.forEach(trait => {
                doc.setFontSize(9);
                doc.setFont('helvetica', 'normal');
                doc.setTextColor(...textColor);
                yPosition = addWrappedText(`• ${trait}`, margin, yPosition, contentWidth, 9);
                yPosition += 3;
            });

            yPosition += 10;

            // Curiosity Fact
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...primaryColor);
            doc.text('Dato Curioso', margin, yPosition);
            yPosition += 8;

            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(...textColor);
            yPosition = addWrappedText(currentCareerData.curiosFact, margin, yPosition, contentWidth, 10);

            // Footer
            const footerY = doc.internal.pageSize.height - 15;
            doc.setFontSize(8);
            doc.setTextColor(150, 150, 150);
            doc.text('Generado por VocaTest - Sistema de Orientación Vocacional', pageWidth / 2, footerY, { align: 'center' });
            
            // Save the PDF
            const fileName = `${currentCareerData.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_vocatest.pdf`;
            doc.save(fileName);
            
        } catch (error) {
            console.error('Error generating PDF:', error);
            showPDFError();
        } finally {
            hidePDFLoadingOverlay();
        }
    }, 500);
}

/**
 * Show PDF loading overlay
 */
function showPDFLoadingOverlay() {
    const overlay = document.getElementById('pdfLoadingOverlay');
    overlay.classList.remove('hidden');
}

/**
 * Hide PDF loading overlay
 */
function hidePDFLoadingOverlay() {
    const overlay = document.getElementById('pdfLoadingOverlay');
    overlay.classList.add('hidden');
}

/**
 * Show PDF generation error
 */
function showPDFError() {
    const overlay = document.getElementById('pdfLoadingOverlay');
    const content = overlay.querySelector('.loading-content');
    
    content.innerHTML = `
        <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #dc3545; margin-bottom: 20px;"></i>
        <p style="color: #dc3545;">Error al generar el PDF</p>
        <button onclick="hidePDFLoadingOverlay()" style="
            margin-top: 15px;
            padding: 10px 20px;
            background: #710137;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        ">Cerrar</button>
    `;
    
    setTimeout(() => {
        hidePDFLoadingOverlay();
        // Reset content for next time
        content.innerHTML = `
            <div class="loading-spinner"></div>
            <p>Generando PDF...</p>
        `;
    }, 3000);
}

/**
 * Handle browser back/forward navigation
 */
function handlePopState(event) {
    const careerName = getCareerFromURL();
    if (careerName) {
        loadCareerDetail(careerName);
    }
}

/**
 * Initialize the application when DOM is loaded
 */
function initializeApp() {
    const careerName = getCareerFromURL();
    
    if (careerName) {
        loadCareerDetail(careerName);
    } else {
        displayNoCareerSpecified();
    }
    
    // Handle browser navigation
    window.addEventListener('popstate', handlePopState);
}

/**
 * Display message when no career is specified
 */
function displayNoCareerSpecified() {
    const container = document.getElementById('careerDetailContainer');
    container.innerHTML = `
        <div style="text-align: center; padding: 50px; background: white; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
            <i class="fas fa-search" style="font-size: 4rem; color: #710137; margin-bottom: 20px;"></i>
            <h2 style="color: #710137; margin-bottom: 15px;">No se especificó una carrera</h2>
            <p style="color: #666; margin-bottom: 30px;">Por favor, selecciona una carrera desde los resultados del test vocacional.</p>
            <a href="test.html" class="back-button">
                <i class="fas fa-clipboard-list"></i>
                Realizar test vocacional
            </a>
        </div>
    `;
}

/**
 * Smooth scroll to element
 * @param {string} elementId - ID of element to scroll to
 */
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * Add keyboard navigation support
 */
function initializeKeyboardNavigation() {
    document.addEventListener('keydown', (event) => {
        // ESC key to go back
        if (event.key === 'Escape') {
            window.location.href = getReturnURL();
        }
        
        // Ctrl/Cmd + P to generate PDF
        if ((event.ctrlKey || event.metaKey) && event.key === 'p') {
            event.preventDefault();
            generateCareerPDF();
        }
    });
}

/**
 * Add touch gesture support for mobile
 */
function initializeTouchSupport() {
    let startX = 0;
    let startY = 0;
    
    document.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', (e) => {
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        
        // Swipe right to go back (minimum 100px swipe)
        if (deltaX > 100 && Math.abs(deltaY) < 50) {
            window.location.href = getReturnURL();
        }
    });
}

/**
 * Performance optimization - Lazy load heavy content
 */
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Event Listeners and Initialization
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    initializeKeyboardNavigation();
    initializeTouchSupport();
    initializeLazyLoading();
});

// Global error handling
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
});

// Export functions for global access
window.loadRelatedCareer = loadRelatedCareer;
window.generateCareerPDF = generateCareerPDF;
window.showPDFLoadingOverlay = showPDFLoadingOverlay;
window.hidePDFLoadingOverlay = hidePDFLoadingOverlay;