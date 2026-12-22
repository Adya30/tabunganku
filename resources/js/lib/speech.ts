type SpeechResultAlternative = {
    transcript: string;
};

type SpeechResult = {
    isFinal: boolean;
    0: SpeechResultAlternative;
};

type SpeechResultList = {
    length: number;
    [index: number]: SpeechResult;
};

export type SpeechResultEvent = {
    resultIndex: number;
    results: SpeechResultList;
};

export type SpeechErrorEvent = {
    error?: string;
    message?: string;
};

export type SpeechRecognitionLike = {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    start: () => void;
    stop: () => void;
    onresult: ((event: SpeechResultEvent) => void) | null;
    onerror: ((event: SpeechErrorEvent) => void) | null;
    onend: (() => void) | null;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

type SpeechWindow = Window & {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
};

let audioContext: AudioContext | null = null;

export function supportsSpeechInput(): boolean {
    const speechWindow = window as SpeechWindow;

    return Boolean(
        speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition,
    );
}

/**
 * Pengukur level suara memakai mikrofon kedua. Di ponsel, mikrofon kedua ini
 * memutus pengenal suara, jadi meter hanya dipakai di perangkat dengan tetikus.
 */
export function supportsInputMeter(): boolean {
    if (typeof window === 'undefined' || !window.matchMedia) {
        return false;
    }

    return window.matchMedia('(pointer: fine)').matches;
}

export function supportsSpeechOutput(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function createRecognition(
    continuous = false,
): SpeechRecognitionLike | null {
    const speechWindow = window as SpeechWindow;
    const Constructor =
        speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;

    if (!Constructor) {
        return null;
    }

    const recognition = new Constructor();

    recognition.lang = 'id-ID';
    recognition.continuous = continuous;
    recognition.interimResults = true;

    return recognition;
}

function context(): AudioContext | null {
    if (typeof window === 'undefined') {
        return null;
    }

    const Constructor =
        window.AudioContext ??
        (window as Window & { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;

    if (!Constructor) {
        return null;
    }

    audioContext ??= new Constructor();

    if (audioContext.state === 'suspended') {
        void audioContext.resume();
    }

    return audioContext;
}

/**
 * Bunyi pendek saat tombol suara ditekan atau dilepas.
 */
export function playCue(frequency = 880, duration = 90, volume = 0.06) {
    const audio = context();

    if (!audio) {
        return;
    }

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration / 1000);

    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(now);
    oscillator.stop(now + duration / 1000 + 0.02);
}

/**
 * Ukur tingkat suara mikrofon. Mengembalikan fungsi untuk berhenti.
 */
export async function startInputMeter(
    onLevel: (level: number) => void,
): Promise<() => void> {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices) {
        return () => {};
    }

    let stream: MediaStream;

    try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
        return () => {};
    }

    const audio = context();

    if (!audio) {
        stream.getTracks().forEach((track) => track.stop());

        return () => {};
    }

    const source = audio.createMediaStreamSource(stream);
    const analyser = audio.createAnalyser();

    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.7;
    source.connect(analyser);

    const samples = new Uint8Array(analyser.fftSize);
    let frame = 0;
    let stopped = false;

    function measure() {
        if (stopped) {
            return;
        }

        analyser.getByteTimeDomainData(samples);

        let sum = 0;

        for (const sample of samples) {
            const value = (sample - 128) / 128;
            sum += value * value;
        }

        const rms = Math.sqrt(sum / samples.length);

        onLevel(Math.min(1, rms * 3.2));
        frame = requestAnimationFrame(measure);
    }

    frame = requestAnimationFrame(measure);

    return () => {
        stopped = true;
        cancelAnimationFrame(frame);
        source.disconnect();
        analyser.disconnect();
        stream.getTracks().forEach((track) => track.stop());
        onLevel(0);
    };
}

let speakToken = 0;
let watchdog: ReturnType<typeof setInterval> | null = null;

function clearWatchdog() {
    if (watchdog !== null) {
        clearInterval(watchdog);
        watchdog = null;
    }
}

export function stopSpeaking() {
    speakToken += 1;
    clearWatchdog();

    if (supportsSpeechOutput()) {
        window.speechSynthesis.cancel();
    }
}

/**
 * Pecah teks panjang jadi potongan pendek agar tidak terpotong browser.
 */
function chunks(text: string): string[] {
    const sentences = text.split(/(?<=[.!?])\s+/);
    const result: string[] = [];
    let current = '';

    for (const sentence of sentences) {
        if ((current + ' ' + sentence).trim().length > 180) {
            if (current !== '') {
                result.push(current.trim());
            }

            current = sentence;
        } else {
            current = `${current} ${sentence}`;
        }
    }

    if (current.trim() !== '') {
        result.push(current.trim());
    }

    return result;
}

export function speak(
    text: string,
    options: { onStart?: () => void; onEnd?: () => void } = {},
) {
    if (!supportsSpeechOutput()) {
        return;
    }

    const clean = text
        .replace(/[*_#`]/g, '')
        .replace(/\s+/g, ' ')
        .trim();

    if (clean === '') {
        return;
    }

    const synth = window.speechSynthesis;

    stopSpeaking();

    const token = speakToken;
    const parts = chunks(clean);
    let index = 0;
    let done = false;

    options.onStart?.();

    function finish() {
        if (done) {
            return;
        }

        done = true;
        clearWatchdog();
        options.onEnd?.();
    }

    // Baca satu potongan sekali jalan. Chrome berhenti sendiri
    // kalau semua potongan dimasukkan ke antrean sekaligus.
    function next() {
        if (done || token !== speakToken) {
            return;
        }

        if (index >= parts.length) {
            finish();

            return;
        }

        const utterance = new SpeechSynthesisUtterance(parts[index]);

        index += 1;

        utterance.lang = 'id-ID';
        utterance.rate = 1.3;
        utterance.pitch = 1;
        utterance.volume = 1;
        utterance.onend = () => next();
        utterance.onerror = () => {
            if (token !== speakToken) {
                return;
            }

            next();
        };

        synth.speak(utterance);
    }

    // Chrome kadang menjeda sendiri saat tab tidak aktif.
    // Penjaga ini melanjutkan suara, bukan membiarkannya berhenti.
    clearWatchdog();
    watchdog = setInterval(() => {
        if (token !== speakToken || done) {
            clearWatchdog();

            return;
        }

        if (synth.paused) {
            synth.resume();

            return;
        }

        if (!synth.speaking && !synth.pending) {
            if (index >= parts.length) {
                finish();
            } else {
                next();
            }
        }
    }, 1000);

    next();
}
