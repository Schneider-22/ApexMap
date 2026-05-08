document.addEventListener('DOMContentLoaded', function() {
    const mapLinks = document.querySelectorAll('.map-link');
    const mapImg = document.getElementById('map');

    mapLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const mapName = this.dataset.map;
            mapImg.src = `picture/${mapName}.png`;
            mapImg.alt = mapName;
        });
    });
});