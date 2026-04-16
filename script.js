const timerDisplay = document.getElementById('timer');
const modeIndicator = document.getElementById('modeIndicator');
const modeBtn = document.getElementById('modeBtn');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

const WORK_MINUTES = 25;
const BREAK_MINUTES = 5;
let isWorkMode = true;
let totalSeconds = WORK_MINUTES * 60;
let timerInterval = null;
let isRunning = false;

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateDisplay() {
    timerDisplay.textContent = formatTime(totalSeconds);
}

function updateModeUI() {
    if (isWorkMode) {
        document.body.classList.remove('break-mode');
        modeIndicator.textContent = '工作模式';
        modeBtn.textContent = '切换到休息';
    } else {
        document.body.classList.add('break-mode');
        modeIndicator.textContent = '休息模式';
        modeBtn.textContent = '切换到工作';
    }
}

function setButtonsDisabled(disabled) {
    modeBtn.disabled = disabled;
    startBtn.disabled = disabled;
    pauseBtn.disabled = disabled;
    resetBtn.disabled = disabled;
}

function toggleMode() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
    }
    
    isWorkMode = !isWorkMode;
    
    if (isWorkMode) {
        totalSeconds = WORK_MINUTES * 60;
    } else {
        totalSeconds = BREAK_MINUTES * 60;
    }
    
    updateModeUI();
    updateDisplay();
}

function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    timerInterval = setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateDisplay();
        } else {
            clearInterval(timerInterval);
            isRunning = false;
            setButtonsDisabled(true);
            alert('时间到');
            setButtonsDisabled(false);
        }
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;
    
    clearInterval(timerInterval);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    
    if (isWorkMode) {
        totalSeconds = WORK_MINUTES * 60;
    } else {
        totalSeconds = BREAK_MINUTES * 60;
    }
    
    updateDisplay();
}

modeBtn.addEventListener('click', toggleMode);
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

updateModeUI();
updateDisplay();
