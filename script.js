// Popis linkova za tvoje videozapise
const linkovi = {
    'video1': 'https://www.youtube.com/watch?v=1vQCBf3tddw',
    'video2': 'https://www.youtube.com/watch?v=E7U1njBlZZY',
    'video3': 'https://artkvart.hr/'
};

function otvoriSadrzaj(id) {
    const url = linkovi[id];
    
    if (url) {
        // Otvara link izravno u novom tabu bez iskakanja alert prozora
        window.open(url, '_blank');
    } else {
        console.error(`Link s oznakom "${id}" nije definiran u script.js datoteci.`);
    }
}
