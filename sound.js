const audioCtx = new (window.AudioContext || window.webkitAudioContext); // webkitAudioContext supports Safari, I think

function playSound(frequency = 440, duration = 0.6) {
    const osc = audioCtx.createOscillator();
    const envelope = audioCtx.createGain();
    osc.connect(envelope);
    envelope.connect(audioCtx.destination);

    envelope.gain.setValueAtTime(0, audioCtx.currentTime);
    envelope.gain.linearRampToValueAtTime(0.4, audioCtx.currentTime + 0.01);
    envelope.gain.linearRampToValueAtTime(0, audioCtx.currentTime + duration);

    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

