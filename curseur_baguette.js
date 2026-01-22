// ================ Curseur Baguette personnalisé ================

// Créer l'élément baguette qui suit le curseur
document.addEventListener('DOMContentLoaded', function() {
    const baguette = document.createElement('div');
    baguette.id = 'custom-cursor-baguette';
    document.body.appendChild(baguette);

    // Suivre le mouvement de la souris
    document.addEventListener('mousemove', function(e) {
        baguette.style.left = e.clientX + 'px';
        baguette.style.top = e.clientY + 'px';
    });

    // Cacher la baguette quand la souris quitte la fenêtre
    document.addEventListener('mouseleave', function() {
        baguette.style.display = 'none';
    });

    // Afficher la baguette quand la souris revient
    document.addEventListener('mouseenter', function() {
        baguette.style.display = 'block';
    });
});
