// Retorna ID do video do YouTube a partir da URL (ou fallback quando vazio)
export function getYouTubeId(url) {
    if (!url) return "7RUA0IOfar8";
    if (url.includes('v=')) {
        return url.split('v=')[1].split('&')[0];
    }
    return url.split('/').pop();
}

// Simula uma porcentagem de "match" (relevância) de 80 a 99%
export function getRandomMatchScore() {
    return Math.floor(Math.random() * 20 + 80);
}

// Retorna texto de duração: se houver progresso, mostra temporada; caso contrário, tempo de filme
export function getRandomDuration(hasProgress) {
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

// Alterna aleatoriamente entre idade com e sem destaque vermelho
export function getRandomAgeBadge() {
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}
