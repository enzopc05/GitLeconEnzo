const images = [
    { emoji: '🌄', title: 'Lever de soleil', description: 'Un magnifique lever de soleil sur les montagnes' },
    { emoji: '🌊', title: 'Océan', description: 'Les vagues bleues de l\'océan Pacifique' },
    { emoji: '🌲', title: 'Forêt', description: 'Une forêt dense et mystérieuse' },
    { emoji: '🏔️', title: 'Montagne', description: 'Des sommets enneigés majestueux' },
    { emoji: '🌸', title: 'Fleurs', description: 'Un champ de fleurs colorées au printemps' },
    { emoji: '🌙', title: 'Nuit étoilée', description: 'Le ciel nocturne parsemé d\'étoiles' }
];

const gallery = document.getElementById('gallery');

images.forEach((img, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.onclick = () => openModal(index);
    
    card.innerHTML = `
        <div class="card-image">${img.emoji}</div>
        <div class="card-content">
            <h3 class="card-title">${img.title}</h3>
            <p class="card-description">${img.description}</p>
        </div>
    `;
    
    gallery.appendChild(card);
});

function openModal(index) {
    const modal = document.getElementById('modal');
    const img = images[index];
    document.getElementById('modalTitle').textContent = img.title;
    document.getElementById('modalDescription').textContent = img.description;
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
}