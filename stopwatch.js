document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const resetBtn = document.getElementById('resetBtn');
    const lapBtn = document.getElementById('lapBtn');
    const lapsContainer = document.getElementById('laps');

    let startTime;
    let elapsedTime = 0;
    let timerInterval;
    let isRunning = false;
    let lapCount = 0;

    // Format time to HH:MM:SS.mmm
    function formatTime(time) {
        const date = new Date(time);
        const hours = date.getUTCHours().toString().padStart(2, '0');
        const minutes = date.getUTCMinutes().toString().padStart(2, '0');
        const seconds = date.getUTCSeconds().toString().padStart(2, '0');
        const milliseconds = date.getUTCMilliseconds().toString().padStart(3, '0');
        
        return `${hours}:${minutes}:${seconds}.${milliseconds}`;
    }

    // Update the display
    function updateDisplay() {
        display.textContent = formatTime(elapsedTime);
    }

    // Start the stopwatch
    function start() {
        if (!isRunning) {
            startTime = Date.now() - elapsedTime;
            timerInterval = setInterval(() => {
                elapsedTime = Date.now() - startTime;
                updateDisplay();
            }, 10); // Update every 10ms for smoother display
            
            isRunning = true;
            toggleButtons();
        }
    }

    // Stop the stopwatch
    function stop() {
        if (isRunning) {
            clearInterval(timerInterval);
            isRunning = false;
            toggleButtons();
        }
    }

    // Reset the stopwatch
    function reset() {
        stop();
        elapsedTime = 0;
        updateDisplay();
        lapsContainer.innerHTML = '';
        lapCount = 0;
    }

    // Record lap time
    function lap() {
        if (isRunning) {
            lapCount++;
            const lapTime = formatTime(elapsedTime);
            const lapItem = document.createElement('div');
            lapItem.className = 'lap-item';
            lapItem.innerHTML = `
                <span class="lap-number">Lap ${lapCount}</span>
                <span class="lap-time">${lapTime}</span>
            `;
            lapsContainer.prepend(lapItem);
        }
    }

    // Toggle buttons state
    function toggleButtons() {
        startBtn.disabled = isRunning;
        stopBtn.disabled = !isRunning;
        lapBtn.disabled = !isRunning;
    }

    // Event listeners
    startBtn.addEventListener('click', start);
    stopBtn.addEventListener('click', stop);
    resetBtn.addEventListener('click', reset);
    lapBtn.addEventListener('click', lap);

    // Initialize display
    updateDisplay();
});


