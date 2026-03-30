document.addEventListener('DOMContentLoaded', () => {
    const profileLinks = document.querySelectorAll('.Perfil');

    profileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const figure = link.querySelector('figure');
            const img = figure.querySelector('img');
            const name = figure.querySelector('figcaption').textContent;

            localStorage.setItem('perfilAtivoNome', name);
            localStorage.setItem('perfilAtivoImagem', img.src);
        });
    });

    // Botões adicionais
    const addProfileBtn = document.getElementById('addProfile');
    const manageProfilesBtn = document.getElementById('manageProfiles');

    addProfileBtn.addEventListener('click', () => {
        alert('Funcionalidade para adicionar perfil em desenvolvimento.');
    });

    manageProfilesBtn.addEventListener('click', () => {
        alert('Funcionalidade para gerenciar perfis em desenvolvimento.');
    });
});