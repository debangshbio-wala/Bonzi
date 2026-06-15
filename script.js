function renderPlants() {
    const grid = document.getElementById('plants-grid');
    grid.innerHTML = '';

    plants.forEach(plant => {
        const card = document.createElement('div');
        card.className = 'plant-card';
        card.innerHTML = `
            <img src="\( {plant.images[0]}" alt=" \){plant.name}">
            <div class="plant-info">
                <h3>${plant.name}</h3>
                <p><strong>${plant.species}</strong></p>
                <p class="price">${plant.price}</p>
                <button onclick="showPlant(${plant.id})">View Details</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function showPlant(id) {
    const plant = plants.find(p => p.id === id);
    if (!plant) return;

    let imagesHTML = '';
    plant.images.forEach(img => {
        imagesHTML += `<img src="\( {img}" alt=" \){plant.name}">`;
    });

    let careHTML = '<ul>';
    plant.care.forEach(item => {
        careHTML += `<li>${item}</li>`;
    });
    careHTML += '</ul>';

    const modalContent = document.getElementById('modal-content');
    modalContent.innerHTML = `
        <div style="padding: 1.5rem;">
            <h2 style="margin-bottom: 0.5rem;">${plant.name}</h2>
            <p style="color: #555; font-size: 1.1rem;">${plant.species} — ${plant.price}</p>
            
            <div class="modal-images">
                ${imagesHTML}
            </div>
            
            <h3 style="margin: 1.5rem 0 0.5rem;">About this tree</h3>
            <p>${plant.description}</p>
            
            <h3 style="margin: 1.5rem 0 0.5rem;">Care Instructions</h3>
            ${careHTML}
            
            <div style="margin-top: 2rem; text-align: center;">
                <button onclick="contactSeller()" style="padding: 1rem 2rem; font-size: 1.2rem;">
                    📞 Order This Tree - 6909051136
                </button>
            </div>
        </div>
    `;

    document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function contactSeller() {
    window.open('https://wa.me/916909051136', '_blank');
}

// Close modal when clicking outside
document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});

renderPlants();
