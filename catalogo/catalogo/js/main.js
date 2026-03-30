import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

// Módulo principal: monta o catálogo na página quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    // Busca nome e imagem do perfil ativo (salvos pelo usuário anteriormente em localStorage)
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) {
            const filename = imagemPerfil.split('/').pop();
            profileIcon.src = '../../assets/' + filename;
        }
    }

    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('mobile-open');
        });

        // Fechar menu ao clicar em um link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('mobile-open');
            });
        });
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        // Para cada categoria de dados, cria um carousel e adiciona no main
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
