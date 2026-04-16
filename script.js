(function() {
    const timeElement = document.querySelector('[data-testid="test-user-time"]');
    
    if (!timeElement) {
        console.warn('Time element not found');
        return;
    }

    function updateEpochTime() {
        const now = Date.now();
        timeElement.textContent = now;
    }

    updateEpochTime();

    const intervalId = setInterval(updateEpochTime, 800);

    window.addEventListener('beforeunload', () => {
        if (intervalId) clearInterval(intervalId);
    });
})();