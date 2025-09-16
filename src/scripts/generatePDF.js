function generatePDF() {
    // Mostrar modal para obtener el nombre de usuario
    showUsernameModal();
}

function showUsernameModal() {
    // Crear el modal con diseño moderno y minimalista
    const modalOverlay = document.createElement('div');
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(8px);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 16px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
        width: 90%;
        max-width: 450px;
        text-align: center;
        color: #333;
        position: relative;
    `;
    
    // Botón de cerrar
    const closeButton = document.createElement('button');
    closeButton.innerHTML = '&times;';
    closeButton.style.cssText = `
        position: absolute;
        top: 15px;
        right: 15px;
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #999;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
    `;
    
    closeButton.addEventListener('mouseover', function() {
        this.style.background = '#f5f5f5';
        this.style.color = '#333';
    });
    
    closeButton.addEventListener('mouseout', function() {
        this.style.background = 'none';
        this.style.color = '#999';
    });
    
    modalContent.appendChild(closeButton);
    
    // Contenido del modal
    modalContent.innerHTML += `
        <div style="margin-bottom: 30px;">
            <div style="font-size: 24px; font-weight: 600; color: #710137; margin-bottom: 8px;">Personaliza tu PDF</div>
            <div style="font-size: 15px; color: #666; line-height: 1.5;">Ingresa tu nombre para generar un reporte personalizado con tus resultados vocacionales</div>
        </div>
        <input type="text" id="pdf-username" placeholder="¿Cómo te llamas?" style="
            width: 100%;
            padding: 14px 16px;
            border: 1px solid #ddd;
            border-radius: 8px;
            font-size: 16px;
            margin-bottom: 25px;
            box-sizing: border-box;
            transition: all 0.2s;
            outline: none;
        ">
        <div style="display: flex; gap: 12px; justify-content: center;">
            <button id="pdf-generate-btn" style="
                background: #710137;
                color: white;
                border: none;
                padding: 14px 28px;
                border-radius: 8px;
                font-size: 15px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s;
                flex: 1;
            ">Generar PDF</button>
            <button id="pdf-cancel-btn" style="
                background: #f5f5f5;
                color: #666;
                border: none;
                padding: 14px 28px;
                border-radius: 8px;
                font-size: 15px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s;
                flex: 1;
            ">Cancelar</button>
        </div>
    `;
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    // Estilos para el hover de los botones
    const generateBtn = document.getElementById('pdf-generate-btn');
    const cancelBtn = document.getElementById('pdf-cancel-btn');
    
    generateBtn.addEventListener('mouseover', function() {
        this.style.background = '#5e1d3e';
        this.style.transform = 'translateY(-2px)';
    });
    
    generateBtn.addEventListener('mouseout', function() {
        this.style.background = '#710137';
        this.style.transform = 'translateY(0)';
    });
    
    cancelBtn.addEventListener('mouseover', function() {
        this.style.background = '#e9e9e9';
        this.style.transform = 'translateY(-2px)';
    });
    
    cancelBtn.addEventListener('mouseout', function() {
        this.style.background = '#f5f5f5';
        this.style.transform = 'translateY(0)';
    });
    
    // Enfocar el input
    setTimeout(() => {
        const usernameInput = document.getElementById('pdf-username');
        usernameInput.focus();
        
        // Efecto de focus en el input
        usernameInput.addEventListener('focus', function() {
            this.style.borderColor = '#710137';
            this.style.boxShadow = '0 0 0 3px rgba(113, 1, 55, 0.1)';
        });
        
        usernameInput.addEventListener('blur', function() {
            this.style.borderColor = '#ddd';
            this.style.boxShadow = 'none';
        });
    }, 100);
    
    // Event listeners
    generateBtn.addEventListener('click', function() {
        const userName = document.getElementById('pdf-username').value.trim() || 'Usuario';
        document.body.removeChild(modalOverlay);
        createPDF(userName);
    });
    
    cancelBtn.addEventListener('click', function() {
        document.body.removeChild(modalOverlay);
    });
    
    closeButton.addEventListener('click', function() {
        document.body.removeChild(modalOverlay);
    });
    
    document.getElementById('pdf-username').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            generateBtn.click();
        }
    });
    
    // Cerrar al hacer clic fuera del modal
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            document.body.removeChild(modalOverlay);
        }
    });
}

function createPDF(userName) {
    // Obtener los resultados actuales
    const result = determineDominantProfiles();
    const dominantCategories = result.profiles;
    
    // Crear un nuevo documento PDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Configuración de colores
    const primaryColor = '#710137';
    const secondaryColor = '#5e1d3e';
    const accentColor = '#3498db';
    const successColor = '#27ae60';
    const warningColor = '#e67e22';
    const lightColor = '#f8f9fa';
    const darkColor = '#2c3e50';
    const lightGray = '#ecf0f1';
    
    // Variables de posición
    let yPosition = 25;
    const margin = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const contentWidth = pageWidth - (margin * 2);
    
    // Función para verificar si necesita nueva página
    const checkPageBreak = (requiredSpace) => {
        if (yPosition + requiredSpace > 270) {
            doc.addPage();
            yPosition = 25;
            return true;
        }
        return false;
    };
    
    // Función para agregar texto con estilos
    const addText = (text, x, y, options = {}) => {
        const { size = 12, style = 'normal', color = darkColor, align = 'left' } = options;
        doc.setFontSize(size);
        doc.setFont(style === 'bold' ? 'helvetica' : 'helvetica', style);
        doc.setTextColor(color);
        doc.text(text, x, y, { align });
    };
    
    // Función para dibujar una línea separadora
    const drawLine = (y) => {
        doc.setDrawColor(220, 220, 220);
        doc.line(margin, y, pageWidth - margin, y);
    };
    
    // Función para agregar un rectángulo con fondo de color
    const addSectionHeader = (text, y, color) => {
        doc.setFillColor(color);
        doc.roundedRect(margin, y, contentWidth, 12, 3, 3, 'F');
        addText(text, margin + 8, y + 8.5, { color: '#ffffff', size: 12, style: 'bold' });
        return y + 15;
    };
    
    // Encabezado del PDF
    addText('RESULTADOS DE TEST VOCACIONAL', pageWidth / 2, 20, { 
        size: 20, 
        style: 'bold', 
        color: primaryColor, 
        align: 'center' 
    });
    
    addText('Descubre tu camino profesional', pageWidth / 2, 28, { 
        size: 14, 
        color: secondaryColor, 
        align: 'center' 
    });
    
    addText(`Generado para: ${userName}`, pageWidth / 2, 36, { 
        size: 11, 
        color: darkColor, 
        align: 'center' 
    });
    
    yPosition = 30;
    drawLine(yPosition);
    yPosition += 15;
    
    // Información del perfil
    yPosition = addSectionHeader('TU PERFIL VOCACIONAL', yPosition, primaryColor);
    
    yPosition += 10;

    if (dominantCategories.length === 1) {
        const profile = careerProfiles[dominantCategories[0]];
        addText(profile.title, margin, yPosition, { size: 16, style: 'bold', color: primaryColor });
        yPosition += 10;
        
        // Descripción con fondo de color suave
        doc.setFillColor(lightGray);
        doc.roundedRect(margin, yPosition, contentWidth, 35, 5, 5, 'F');
        
        const splitDescription = doc.splitTextToSize(profile.description, contentWidth - 15);
        doc.setTextColor(darkColor);
        doc.setFontSize(11);
        doc.text(splitDescription, margin + 8, yPosition + 10);
        
        yPosition += 40;
    } else {
        addText('Perfil Multidisciplinario', margin, yPosition, { size: 16, style: 'bold', color: primaryColor });
        yPosition += 8;
        
        doc.setFillColor(lightGray);
        doc.roundedRect(margin, yPosition, contentWidth, 45, 5, 5, 'F');
        
        const description = "Tus intereses y habilidades se distribuyen en varias áreas. " +
                           "Eres una persona versátil con capacidad para integrar diferentes perspectivas. " +
                           "Esta combinación única te permite abordar problemas desde múltiples ángulos " +
                           "y adaptarte a diversos entornos profesionales.";
        
        const splitDescription = doc.splitTextToSize(description, contentWidth - 15);
        doc.setTextColor(darkColor);
        doc.setFontSize(11);
        doc.text(splitDescription, margin + 8, yPosition + 10);
        
        yPosition += 50;
    }
    
    drawLine(yPosition);
    yPosition += 10;
    
    // Estadísticas de resultados
    checkPageBreak(80);
    yPosition = addSectionHeader('TUS RESULTADOS POR ÁREA', yPosition, accentColor);

    yPosition += 10;
    
    Object.keys(categoryScores).forEach(category => {
        const percentage = Math.round(result.percentages[category]);
        const isDominant = dominantCategories.includes(category);
        
        // Verificar espacio para la siguiente categoría
        if (checkPageBreak(15)) {
            yPosition = addSectionHeader('TUS RESULTADOS POR ÁREA (CONTINUACIÓN)', yPosition, accentColor);
        }
        
        // Nombre de la categoría
        addText(careerProfiles[category].title, margin, yPosition, { 
            size: 11, 
            style: isDominant ? 'bold' : 'normal', 
            color: isDominant ? primaryColor : darkColor 
        });
        
        // Barra de progreso
        const barWidth = contentWidth * 0.5;
        const barHeight = 8;
        const barX = margin + contentWidth * 0.5;
        
        // Fondo de la barra
        doc.setDrawColor(220, 220, 220);
        doc.setFillColor(240, 240, 240);
        doc.roundedRect(barX, yPosition - 5, barWidth, barHeight, 2, 2, 'F');
        
        // Barra de progreso
        const progressWidth = (percentage / 100) * barWidth;
        doc.setFillColor(isDominant ? primaryColor : '#95a5a6');
        doc.roundedRect(barX, yPosition - 5, progressWidth, barHeight, 2, 2, 'F');
        
        // Porcentaje
        addText(`${percentage}%`, barX + barWidth + 5, yPosition, { 
            size: 10, 
            style: isDominant ? 'bold' : 'normal',
            color: isDominant ? primaryColor : darkColor
        });
        
        yPosition += 12;
    });
    
    yPosition += 10;
    drawLine(yPosition);
    yPosition += 15;
    
    // Carreras recomendadas
    checkPageBreak(50);
    yPosition = addSectionHeader('CARRERAS RECOMENDADAS', yPosition, successColor);
    
    yPosition += 15;

    let combinedCareers = [];
    if (dominantCategories.length === 1) {
        combinedCareers = careerProfiles[dominantCategories[0]].careers;
    } else {
        dominantCategories.forEach(category => {
            careerProfiles[category].careers.forEach(career => {
                if (!combinedCareers.includes(career)) {
                    combinedCareers.push(career);
                }
            });
        });
        combinedCareers.sort();
    }
    
    combinedCareers.forEach((career, index) => {
        // Verificar si necesita nueva página
        if (checkPageBreak(10)) {
            yPosition = addSectionHeader('CARRERAS RECOMENDADAS (CONTINUACIÓN)', yPosition, successColor);
        }
        
        // Bullet point
        doc.setFillColor(successColor);
        doc.circle(margin + 5, yPosition - 2, 2, 'F');
        
        // Nombre de la carrera
        addText(career, margin + 12, yPosition, { size: 11 });
        
        yPosition += 8;
    });
    
    yPosition += 10;
    
    // Recomendaciones
    checkPageBreak(50);
    yPosition = addSectionHeader('RECOMENDACIONES PARA TU DESARROLLO', yPosition, warningColor);
    
    yPosition += 15;
    
    let combinedRecommendations = [];
    if (dominantCategories.length === 1) {
        combinedRecommendations = careerProfiles[dominantCategories[0]].recommendations;
    } else {
        dominantCategories.forEach(category => {
            careerProfiles[category].recommendations.forEach(recommendation => {
                if (!combinedRecommendations.includes(recommendation)) {
                    combinedRecommendations.push(recommendation);
                }
            });
        });
    }
    
    combinedRecommendations.forEach((recommendation, index) => {
        // Verificar si necesita nueva página
        if (checkPageBreak(20)) {
            yPosition = addSectionHeader('RECOMENDACIONES PARA TU DESARROLLO (CONTINUACIÓN)', yPosition, warningColor);
        }
        
        // Bullet point
        doc.setFillColor(warningColor);
        doc.circle(margin + 5, yPosition - 2, 2, 'F');
        
        // Texto de recomendación
        const splitText = doc.splitTextToSize(recommendation, contentWidth - 15);
        doc.setTextColor(darkColor);
        doc.setFontSize(11);
        doc.text(splitText, margin + 12, yPosition);
        
        yPosition += (splitText.length * 6) + 4;
    });
    
    // Pie de página en todas las páginas
    const totalPages = doc.internal.getNumberOfPages();
    const dateStr = new Date().toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        
        // Línea separadora
        doc.setDrawColor(220, 220, 220);
        doc.line(margin, 277, pageWidth - margin, 277);
        
        // Texto del pie de página
        doc.setFontSize(9);
        doc.setTextColor(150, 150, 150);
        doc.text(`Página ${i} de ${totalPages} • ${userName}`, margin, 283);
        doc.text(`Generado el ${dateStr}`, pageWidth - margin, 283, { align: 'right' });
    }
    
    // Guardar el PDF
    const fileName = `Resultados_Vocacionales_${userName.replace(/\s+/g, '_')}.pdf`;
    doc.save(fileName);
    
    // Mostrar notificación de éxito
    showSuccessNotification(fileName);
}

function showSuccessNotification(fileName) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 16px 24px;
        border-radius: 10px;
        box-shadow: 0 6px 16px rgba(0,0,0,0.15);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideIn 0.3s ease;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-check-circle" style="font-size: 22px;"></i>
        <div>
            <div style="font-weight: 600; font-size: 15px;">PDF generado con éxito</div>
            <div style="font-size: 13px; opacity: 0.9;">${fileName}</div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Eliminar la notificación después de 5 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 5000);
    
    // Agregar estilos de animación si no existen
    if (!document.getElementById('notification-styles')) {
        const styleElement = document.createElement('style');
        styleElement.id = 'notification-styles';
        styleElement.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100px); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100px); opacity: 0; }
            }
        `;
        document.head.appendChild(styleElement);
    }
}