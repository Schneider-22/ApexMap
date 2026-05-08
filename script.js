document.addEventListener('DOMContentLoaded', function() {
    const mapLinks = document.querySelectorAll('.map-link');
    const mapImg = document.getElementById('map');
    const mapContainer = document.getElementById('map-container');

    const defaultScale = 1;
    let currentScale = defaultScale;
    let offsetX = 0;
    let offsetY = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    const scaleStep = 0.1;
    const minScale = 0.5;
    const maxScale = 4;

    mapLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const mapName = this.dataset.map;
            mapImg.src = `picture/${mapName}.png`;
            mapImg.alt = mapName;
            resetScale();
        });
    });

    mapContainer.addEventListener('wheel', function(e) {
        e.preventDefault();
        const direction = e.deltaY > 0 ? -1 : 1;
        const newScale = currentScale + (direction * scaleStep);
        currentScale = Math.max(minScale, Math.min(maxScale, newScale));
        updateTransform();
    });

    mapImg.addEventListener('mousedown', function(e) {
        if (currentScale > 1) {
            isDragging = true;
            startX = e.clientX - offsetX;
            startY = e.clientY - offsetY;
            mapImg.style.cursor = 'grabbing';
            e.preventDefault();
        }
    });

    document.addEventListener('mousemove', function(e) {
        if (isDragging) {
            offsetX = e.clientX - startX;
            offsetY = e.clientY - startY;
            constrainOffset();
            updateTransform();
        }
    });

    document.addEventListener('mouseup', function() {
        if (isDragging) {
            isDragging = false;
            mapImg.style.cursor = currentScale > 1 ? 'grab' : 'zoom-in';
        }
    });

    document.addEventListener('mouseleave', function() {
        if (isDragging) {
            isDragging = false;
            mapImg.style.cursor = currentScale > 1 ? 'grab' : 'zoom-in';
        }
    });

    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetScale);
    }

    function constrainOffset() {
        if (mapImg.complete) {
            const containerWidth = mapContainer.offsetWidth;
            const containerHeight = mapContainer.offsetHeight;
            const imgWidth = mapImg.naturalWidth * currentScale;
            const imgHeight = mapImg.naturalHeight * currentScale;

            const maxOffsetX = Math.max(0, (imgWidth - containerWidth) / 2);
            const maxOffsetY = Math.max(0, (imgHeight - containerHeight) / 2);

            offsetX = Math.max(-maxOffsetX, Math.min(maxOffsetX, offsetX));
            offsetY = Math.max(-maxOffsetY, Math.min(maxOffsetY, offsetY));
        }
    }

    function updateTransform() {
        mapImg.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${currentScale})`;
    }

    function resetScale() {
        currentScale = defaultScale;
        offsetX = 0;
        offsetY = 0;
        updateTransform();
        mapImg.style.cursor = 'zoom-in';
    }
});