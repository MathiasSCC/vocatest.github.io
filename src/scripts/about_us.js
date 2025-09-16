// About Us Page JavaScript
class AboutUsManager {
    constructor() {
        this.teamData = null;
        this.init();
    }

    async init() {
        await this.loadTeamData();
        this.renderTeamMembers();
        this.initializeAnimations();
        this.initializeCounters();
        this.addEventListeners();
    }

    async loadTeamData() {
        try {
            const response = await fetch('src/data/group/member_information.json');
            this.teamData = await response.json();
        } catch (error) {
            console.error('Error loading team data:', error);
            // Fallback data in case JSON file is not available
            this.teamData = this.getFallbackData();
        }
    }

    getFallbackData() {
        return {
            teamMembers: [
                {
                    id: 1,
                    name: "Mathias Contreras",
                    role: "Desarrollador Frontend",
                    image: "src/assets/images/team/mathias_contreras.jpg",
                    description: "La pasión por el código y el diseño me impulsa a crear experiencias digitales que conecten con las personas y las inspiren a descubrir su potencial.",
                    email: "contrerascamachomathias09@gmail.com",
                    instagram: "https://www.instagram.com/msebca/",
                    phone: ""
                },
                {
                    id: 2,
                    name: "Leonardo Camacho",
                    role: "Analista de Datos",
                    image: "src/assets/images/team/leonardo_camacho.jpg",
                    description: "Creo firmemente que cada dato cuenta una historia, y mi misión es descifrar esas historias para ayudar a otros a tomar decisiones que cambien sus vidas.",
                    email: "leonardo.camacho@email.com",
                    instagram: "",
                    phone: "+51 999 123 456"
                },
                {
                    id: 3,
                    name: "Franck Huaman",
                    role: "Especialista en UX/UI",
                    image: "src/assets/images/team/franck_huaman.jpg",
                    description: "El diseño no es solo lo que se ve, es cómo funciona. Mi objetivo es crear interfaces intuitivas que hagan que descubrir tu vocación sea una experiencia memorable.",
                    email: "franck.huaman@email.com",
                    instagram: "",
                    phone: "+51 999 987 654"
                },
                {
                    id: 4,
                    name: "Sebastián Torres",
                    role: "Desarrollador Backend",
                    image: "src/assets/images/team/sebastian_torres.jpg",
                    description: "Construyo la base sólida que sostiene nuestros sueños digitales. Cada línea de código que escribo está pensada para empoderar el futuro de los jóvenes.",
                    email: "sebastian.torres@email.com",
                    instagram: "",
                    phone: "+51 999 555 777"
                },
                {
                    id: 5,
                    name: "Luciana Alfaro",
                    role: "Psicóloga Educativa",
                    image: "src/assets/images/team/luciana_alfaro.jpg",
                    description: "Comprendo que elegir una carrera puede ser abrumador. Mi propósito es acompañar a cada estudiante en este viaje de autodescubrimiento con empatía y profesionalismo.",
                    email: "luciana.alfaro@email.com",
                    instagram: "",
                    phone: "+51 999 444 888"
                },
                {
                    id: 6,
                    name: "Diego Ramírez",
                    role: "Coordinador de Proyecto",
                    image: "src/assets/images/team/diego_ramirez.jpg",
                    description: "Liderar este equipo extraordinario es mi mayor motivación. Juntos estamos construyendo puentes hacia el futuro profesional de miles de jóvenes.",
                    email: "diego.ramirez@email.com",
                    instagram: "",
                    phone: "+51 999 333 222"
                }
            ],
            statistics: {
                totalMembers: 6,
                dedication: "100%",
                commonGoal: 1
            }
        };
    }

    renderTeamMembers() {
        const teamGrid = document.getElementById('teamGrid');
        if (!teamGrid || !this.teamData) return;

        teamGrid.innerHTML = '';

        this.teamData.teamMembers.forEach((member, index) => {
            const memberCard = this.createMemberCard(member, index);
            teamGrid.appendChild(memberCard);
        });
    }

    createMemberCard(member, index) {
        const card = document.createElement('div');
        card.className = 'team-member';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', (index * 100).toString());

        // Handle social links
        const socialLinks = this.createSocialLinks(member);

        card.innerHTML = `
            <img src="${member.image}" alt="${member.name}" class="member-photo" onerror="this.src='src/assets/images/team/default-avatar.png'">
            <div class="member-name">${member.name}</div>
            <div class="member-role">${member.role}</div>
            <div class="member-description">${member.description}</div>
            <div class="member-social">
                ${socialLinks}
            </div>
        `;

        return card;
    }

    createSocialLinks(member) {
        let socialLinks = '';

        if (member.email) {
            socialLinks += `
                <a href="mailto:${member.email}" class="social-link email-link" title="Email">
                    <i class="fa-solid fa-envelope"></i>
                </a>
            `;
        }

        if (member.instagram) {
            socialLinks += `
                <a href="${member.instagram}" class="social-link instagram-link" title="Instagram" target="_blank" rel="noopener noreferrer">
                    <i class="fa-brands fa-instagram"></i>
                </a>
            `;
        }

        if (member.phone) {
            socialLinks += `
                <a href="tel:${member.phone}" class="social-link phone-link" title="Teléfono">
                    <i class="fa-solid fa-phone"></i>
                </a>
            `;
        }

        return socialLinks;
    }

    initializeAnimations() {
        // Initialize AOS (Animate On Scroll) library
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-in-out',
                once: true,
                offset: 100
            });
        }

        // Add intersection observer for additional animations
        this.setupIntersectionObserver();
    }

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, observerOptions);

        // Observe team members
        const teamMembers = document.querySelectorAll('.team-member');
        teamMembers.forEach(member => observer.observe(member));

        // Observe value cards
        const valueCards = document.querySelectorAll('.value-card');
        valueCards.forEach(card => observer.observe(card));
    }

    initializeCounters() {
        // Animated counters for statistics
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
            if (isNaN(target)) return;

            const increment = target / 50;
            let current = 0;

            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current) + (counter.textContent.includes('%') ? '%' : '+');
                    setTimeout(updateCounter, 30);
                } else {
                    counter.textContent = counter.textContent.includes('%') ? '100%' : target + '+';
                }
            };

            // Start counter when element is visible
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    updateCounter();
                    observer.disconnect();
                }
            });

            observer.observe(counter);
        });
    }

    addEventListeners() {
        // Smooth scroll for internal links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add hover effects to team member cards
        this.addTeamCardHoverEffects();

        // Add parallax effect to hero section
        this.addParallaxEffect();
    }

    addTeamCardHoverEffects() {
        const teamMembers = document.querySelectorAll('.team-member');
        
        teamMembers.forEach(member => {
            member.addEventListener('mouseenter', () => {
                member.style.transform = 'translateY(-10px) scale(1.02)';
            });

            member.addEventListener('mouseleave', () => {
                member.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    addParallaxEffect() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (scrolled < hero.offsetHeight) {
                hero.style.transform = `translateY(${rate}px)`;
            }
        });
    }

    // Utility method to refresh team data (can be called externally)
    async refreshTeamData() {
        await this.loadTeamData();
        this.renderTeamMembers();
    }

    // Method to filter team members by role
    filterByRole(role) {
        const teamMembers = document.querySelectorAll('.team-member');
        
        teamMembers.forEach(member => {
            const memberRole = member.querySelector('.member-role').textContent.toLowerCase();
            if (role === 'all' || memberRole.includes(role.toLowerCase())) {
                member.style.display = 'block';
                member.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                member.style.display = 'none';
            }
        });
    }

    // Method to search team members by name
    searchMembers(query) {
        const teamMembers = document.querySelectorAll('.team-member');
        const searchQuery = query.toLowerCase();
        
        teamMembers.forEach(member => {
            const memberName = member.querySelector('.member-name').textContent.toLowerCase();
            const memberDescription = member.querySelector('.member-description').textContent.toLowerCase();
            
            if (memberName.includes(searchQuery) || memberDescription.includes(searchQuery) || searchQuery === '') {
                member.style.display = 'block';
                member.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                member.style.display = 'none';
            }
        });
    }
}

// Initialize the About Us Manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.aboutUsManager = new AboutUsManager();
});

// Add some utility functions that can be used globally
window.filterTeamByRole = (role) => {
    if (window.aboutUsManager) {
        window.aboutUsManager.filterByRole(role);
    }
};

window.searchTeamMembers = (query) => {
    if (window.aboutUsManager) {
        window.aboutUsManager.searchMembers(query);
    }
};

// Add CSS classes for animations
const additionalStyles = `
    .animated {
        animation: slideInUp 0.6s ease-out forwards;
    }

    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);