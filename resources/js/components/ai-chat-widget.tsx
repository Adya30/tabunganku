import { router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { actions as aiChatActions } from '@/routes/ai-chat';
import { aiChat } from '@/routes';
import { errorMessage, postJson } from '@/lib/http';
import {
    createRecognition,
    playCue,
    speak,
    startInputMeter,
    stopSpeaking,
    supportsInputMeter,
    supportsSpeechInput,
    supportsSpeechOutput,
    type SpeechRecognitionLike,
} from '@/lib/speech';

type AiAction =
    | {
          kind: 'transaction';
          name: string;
          amount: number;
          date: string;
          type: 'income' | 'expense';
          expense_type: 'harian' | 'bulanan' | null;
          is_routine: boolean;
      }
    | {
          kind: 'note';
          title: string;
          date: string;
      }
    | {
          kind: 'saving';
          name: string;
          amount: number;
      }
    | {
          kind: 'update_saving';
          id: string;
          name: string;
          amount: number;
      }
    | {
          kind: 'delete_saving';
          id: string;
          name: string;
          amount: number;
      }
    | {
          kind: 'delete_transaction';
          id: string;
          name: string;
          amount: number;
          date: string;
          type: 'income' | 'expense';
      }
    | {
          kind: 'restore_transaction';
      }
    | {
          kind: 'activity';
          name: string;
          type: 'rutin' | 'harian';
          date: string;
          start_time: string;
          end_time: string;
      }
    | {
          kind: 'update_activity';
          id: string;
          name: string;
          type: 'rutin' | 'harian';
          date: string;
          start_time: string;
          end_time: string;
      }
    | {
          kind: 'delete_activity';
          id: string;
          name: string;
          type: 'rutin' | 'harian';
          date: string;
          start_time: string;
          end_time: string;
      };

type ChatMessage = {
    role: 'user' | 'assistant';
    content: string;
    actions?: AiAction[];
    saved?: boolean;
};

const STORAGE_KEY = 'tabunganku:ai-chat';
const MAX_STORED = 30;

const SUGGESTIONS = [
    'Bagaimana kondisi keuanganku bulan ini?',
    'Bagian mana yang bisa aku hemat?',
    'Beri saran mengatur gaji bulan ini.',
    'Apakah pengeluaran rutinku wajar?',
];

function parseActions(value: unknown): AiAction[] | undefined {
    if (!Array.isArray(value) || value.length === 0) {
        return undefined;
    }

    const parsed = value.filter(
        (item): item is AiAction =>
            typeof item === 'object' &&
            item !== null &&
            'kind' in item &&
            (item.kind === 'transaction' ||
                item.kind === 'note' ||
                item.kind === 'saving' ||
                item.kind === 'update_saving' ||
                item.kind === 'delete_saving' ||
                item.kind === 'delete_transaction' ||
                item.kind === 'restore_transaction' ||
                item.kind === 'activity' ||
                item.kind === 'update_activity' ||
                item.kind === 'delete_activity'),
    );

    return parsed.length > 0 ? parsed : undefined;
}

function readHistory(): ChatMessage[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);

        if (!raw) {
            return [];
        }

        const parsed: unknown = JSON.parse(raw);

        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed
            .filter(
                (item): item is ChatMessage =>
                    typeof item === 'object' &&
                    item !== null &&
                    'role' in item &&
                    'content' in item &&
                    (item.role === 'user' || item.role === 'assistant') &&
                    typeof item.content === 'string',
            )
            .map((item) => ({
                role: item.role,
                content: item.content,
                actions: parseActions(item.actions),
                saved: item.saved === true,
            }))
            .slice(-MAX_STORED);
    } catch {
        return [];
    }
}

function writeHistory(messages: ChatMessage[]) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(messages.slice(-MAX_STORED)),
        );
    } catch {
        return;
    }
}

function formatDate(value: string): string {
    const parsed = new Date(`${value}T00:00:00`);

    if (Number.isNaN(parsed.getTime())) {
        return value;
    }

    return parsed.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function actionLabel(action: AiAction): string {
    if (action.kind === 'note') {
        return `Catatan: ${action.title} · ${formatDate(action.date)}`;
    }

    if (action.kind === 'saving') {
        const amount = new Intl.NumberFormat('id-ID').format(action.amount);

        return `Tabungan: ${action.name || 'Data'} · Rp ${amount}`;
    }

    if (action.kind === 'update_saving') {
        const amount = new Intl.NumberFormat('id-ID').format(action.amount);

        return `Ubah tabungan: ${action.name || 'Data'} · Rp ${amount}`;
    }

    if (action.kind === 'delete_saving') {
        const amount = new Intl.NumberFormat('id-ID').format(action.amount);

        return `Hapus tabungan: ${action.name || 'Data'} · Rp ${amount}`;
    }

    if (action.kind === 'restore_transaction') {
        return 'Kembalikan data yang terakhir dihapus';
    }

    if (
        action.kind === 'activity' ||
        action.kind === 'update_activity' ||
        action.kind === 'delete_activity'
    ) {
        const prefix =
            action.kind === 'activity'
                ? 'Kegiatan'
                : action.kind === 'update_activity'
                  ? 'Ubah kegiatan'
                  : 'Hapus kegiatan';

        return `${prefix}: ${action.name} · ${
            action.type === 'rutin' ? 'Rutin' : 'Harian'
        } · ${formatDate(action.date)} · ${action.start_time}-${
            action.end_time
        }`;
    }

    const amount = new Intl.NumberFormat('id-ID').format(action.amount);
    const detail = `${action.name || 'Data'} · Rp ${amount} · ${formatDate(
        action.date,
    )}`;

    if (action.kind === 'delete_transaction') {
        return `Hapus ${
            action.type === 'income' ? 'pemasukan' : 'pengeluaran'
        }: ${detail}`;
    }

    return `${action.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}: ${detail}`;
}

function actionIcon(action: AiAction): string {
    if (action.kind === 'note') {
        return 'fa-calendar-days text-amber-500';
    }

    if (action.kind === 'saving') {
        return 'fa-piggy-bank text-brand-600';
    }

    if (action.kind === 'update_saving') {
        return 'fa-pen text-brand-600';
    }

    if (
        action.kind === 'delete_transaction' ||
        action.kind === 'delete_saving'
    ) {
        return 'fa-trash-can text-red-500';
    }

    if (action.kind === 'restore_transaction') {
        return 'fa-rotate-left text-brand-600';
    }

    if (
        action.kind === 'activity' ||
        action.kind === 'update_activity' ||
        action.kind === 'delete_activity'
    ) {
        return action.kind === 'delete_activity'
            ? 'fa-trash-can text-red-500'
            : 'fa-clock text-amber-500';
    }

    return 'fa-receipt text-brand-600';
}

export default function AiChatWidget() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>(readHistory);
    const [input, setInput] = useState('');
    const [sending, setSending] = useState(false);
    const [saving, setSaving] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [listening, setListening] = useState(false);
    const [canSpeakInput] = useState(() => supportsSpeechInput());
    const [canMeter] = useState(() => supportsInputMeter());
    const [canSpeakOutput] = useState(() => supportsSpeechOutput());
    const [level, setLevel] = useState(0);
    const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);
    const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
    const meterStopRef = useRef<(() => void) | null>(null);

    useEffect(() => {
        writeHistory(messages);
    }, [messages]);

    useEffect(() => {
        const element = inputRef.current;

        if (!element) {
            return;
        }

        const limit = Math.round(window.innerHeight * 0.4);

        element.style.height = 'auto';
        element.style.height = `${Math.min(element.scrollHeight, limit)}px`;
    }, [input, open]);

    useEffect(() => {
        if (!open) {
            stopSpeaking();
            setSpeakingIndex(null);
            setLevel(0);

            return;
        }

        inputRef.current?.focus();

        function handleKey(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setOpen(false);
            }
        }

        document.addEventListener('keydown', handleKey);

        return () => document.removeEventListener('keydown', handleKey);
    }, [open]);

    useEffect(() => {
        const container = scrollRef.current;

        if (container) {
            container.scrollTop = container.scrollHeight;
        }
    }, [messages, sending, open]);

    useEffect(() => {
        return () => {
            recognitionRef.current?.stop();
            meterStopRef.current?.();
            stopSpeaking();
        };
    }, []);

    function stopMeter() {
        meterStopRef.current?.();
        meterStopRef.current = null;
        setLevel(0);
    }

    function stopListening(playSound = true) {
        recognitionRef.current?.stop();
        recognitionRef.current = null;
        setListening(false);
        stopMeter();

        if (playSound) {
            playCue(620, 70);
        }
    }

    function startListening() {
        if (listening || sending) {
            return;
        }

        if (!window.isSecureContext) {
            setError(
                'Suara hanya jalan lewat HTTPS. Buka aplikasi dengan https://.',
            );

            return;
        }

        const recognition = createRecognition(true);

        if (!recognition) {
            setError('Browser ini belum mendukung suara. Pakai Chrome.');

            return;
        }

        stopSpeaking();
        setSpeakingIndex(null);
        setError(null);
        recognitionRef.current = recognition;
        playCue(920, 90);

        let finalText = '';

        recognition.onresult = (event) => {
            let interim = '';

            for (
                let index = event.resultIndex;
                index < event.results.length;
                index += 1
            ) {
                const result = event.results[index];

                if (result.isFinal) {
                    finalText += result[0].transcript;
                } else {
                    interim += result[0].transcript;
                }
            }

            setInput(`${finalText}${interim}`.trimStart());
        };

        recognition.onerror = (event) => {
            recognitionRef.current = null;
            setListening(false);
            stopMeter();

            const code = event?.error ?? '';

            if (code === 'aborted' || code === 'no-speech') {
                return;
            }

            setError(
                code === 'not-allowed' || code === 'service-not-allowed'
                    ? 'Izin mikrofon ditolak. Beri izin mikrofon untuk situs ini, lalu coba lagi.'
                    : 'Suara tidak tertangkap. Coba lagi atau ketik manual.',
            );
        };

        recognition.onend = () => {
            if (recognitionRef.current === recognition) {
                recognitionRef.current = null;
            }

            setListening(false);
            stopMeter();
            inputRef.current?.focus();
        };

        try {
            recognition.start();
            setListening(true);

            if (canMeter) {
                void startInputMeter(setLevel).then((stop) => {
                    if (recognitionRef.current === recognition) {
                        meterStopRef.current = stop;
                    } else {
                        stop();
                    }
                });
            }
        } catch {
            recognitionRef.current = null;
            setListening(false);
            setError(
                'Mikrofon tidak bisa dipakai. Beri izin mikrofon di browser.',
            );
        }
    }

    function handleMicPress() {
        if (listening) {
            stopListening();

            return;
        }

        startListening();
    }

    function toggleSpeak(index: number, text: string) {
        if (speakingIndex === index) {
            stopSpeaking();
            setSpeakingIndex(null);

            return;
        }

        stopSpeaking();
        playCue(900, 60);
        speak(text, {
            onStart: () => setSpeakingIndex(index),
            onEnd: () =>
                setSpeakingIndex((current) =>
                    current === index ? null : current,
                ),
        });
    }

    async function send(text: string) {
        const question = text.trim();

        if (question === '' || sending) {
            return;
        }

        recognitionRef.current?.stop();
        stopSpeaking();
        setSpeakingIndex(null);

        const nextMessages: ChatMessage[] = [
            ...messages,
            { role: 'user', content: question },
        ];

        setMessages(nextMessages);
        setInput('');
        setError(null);
        setSending(true);

        try {
            const payload = await postJson<{
                reply?: string;
                actions?: AiAction[];
            }>(aiChat.url(), {
                messages: nextMessages
                    .slice(-10)
                    .map(({ role, content }) => ({ role, content })),
            });

            const reply = payload.reply?.trim();

            if (!reply) {
                throw new Error('Asisten AI tidak mengirim jawaban.');
            }

            const actions = Array.isArray(payload.actions)
                ? payload.actions
                : undefined;

            setMessages([
                ...nextMessages,
                { role: 'assistant', content: reply, actions },
            ]);
        } catch (caught) {
            setError(
                errorMessage(
                    caught,
                    'Asisten AI sedang tidak bisa dihubungi. Coba lagi.',
                ),
            );
        } finally {
            setSending(false);
        }
    }

    async function saveActions(index: number) {
        const message = messages[index];

        if (!message?.actions?.length || saving !== null) {
            return;
        }

        setSaving(index);
        setError(null);

        try {
            const payload = await postJson<{ message?: string }>(
                aiChatActions.url(),
                { actions: message.actions },
            );

            setMessages((current) =>
                current.map((item, position) =>
                    position === index
                        ? {
                              ...item,
                              actions: undefined,
                              saved: true,
                              content: `${item.content}\n\n${payload.message ?? 'Data tersimpan.'}`,
                          }
                        : item,
                ),
            );

            router.reload();
        } catch (caught) {
            setError(errorMessage(caught, 'Gagal menyimpan. Coba lagi.'));
        } finally {
            setSaving(null);
        }
    }

    function dismissActions(index: number) {
        setMessages((current) =>
            current.map((item, position) =>
                position === index
                    ? {
                          ...item,
                          actions: undefined,
                          saved: true,
                          content: `${item.content}\n\nBaik, tidak ada yang disimpan.`,
                      }
                    : item,
            ),
        );
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        void send(input);
    }

    function clearHistory() {
        recognitionRef.current?.stop();
        stopSpeaking();
        setSpeakingIndex(null);
        setMessages([]);
        setError(null);
    }

    return (
        <>
            <div
                className={`fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6 ${
                    open ? 'hidden sm:block' : ''
                }`}
            >
                <button
                    type="button"
                    onClick={() => setOpen((current) => !current)}
                    title={open ? 'Tutup asisten AI' : 'Buka asisten AI'}
                    aria-label={open ? 'Tutup asisten AI' : 'Buka asisten AI'}
                    aria-expanded={open}
                    className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-brand-600 text-xl text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                    <i
                        className={`fa-solid ${
                            open ? 'fa-xmark' : 'fa-comment-dots'
                        }`}
                        aria-hidden="true"
                    />
                </button>
            </div>

            <AnimatePresence>
                {open ? (
                    <motion.div
                        key="backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        onClick={() => setOpen(false)}
                        aria-hidden="true"
                        className="fixed inset-0 z-40 bg-navy-900/30 backdrop-blur-sm sm:hidden"
                    />
                ) : null}
                {open ? (
                    <motion.section
                        initial={{ opacity: 0, y: 16, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        style={{ transformOrigin: 'bottom right' }}
                        aria-label="Asisten AI keuangan"
                        className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-white shadow-2xl sm:inset-auto sm:right-6 sm:bottom-24 sm:h-auto sm:max-h-[min(34rem,calc(100vh-7rem))] sm:w-[min(23rem,calc(100vw-2rem))] sm:rounded-2xl sm:border sm:border-brand-100"
                    >
                        <header className="flex items-center justify-between gap-2 border-b border-brand-100 bg-white px-4 py-3">
                            <div className="flex min-w-0 items-center gap-2">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                                    <i
                                        className="fa-solid fa-wand-magic-sparkles"
                                        aria-hidden="true"
                                    />
                                </span>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-navy-900">
                                        Asisten AI
                                    </p>
                                </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-1">
                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    aria-label="Tutup asisten AI"
                                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:hidden"
                                >
                                    <i
                                        className="fa-solid fa-xmark"
                                        aria-hidden="true"
                                    />
                                </button>
                                <button
                                    type="button"
                                    onClick={clearHistory}
                                    disabled={messages.length === 0 && !error}
                                    title="Mulai percakapan baru"
                                    aria-label="Mulai percakapan baru"
                                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <i
                                        className="fa-solid fa-trash-can"
                                        aria-hidden="true"
                                    />
                                </button>
                            </div>
                        </header>

                        <div
                            ref={scrollRef}
                            className="no-scrollbar flex-1 space-y-3 overflow-y-auto bg-[#f7faff] px-4 py-4"
                            aria-live="polite"
                        >
                            {messages.length === 0 ? (
                                <div className="space-y-3">
                                    <p className="text-sm text-slate-600">
                                        Halo! Tanya apa saja soal keuanganmu.
                                        Contoh:
                                    </p>
                                    <div className="flex flex-col gap-2">
                                        {SUGGESTIONS.map((suggestion) => (
                                            <button
                                                key={suggestion}
                                                type="button"
                                                onClick={() =>
                                                    void send(suggestion)
                                                }
                                                className="cursor-pointer rounded-xl border border-brand-100 bg-white px-3 py-2 text-left text-sm text-navy-900 transition hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                                            >
                                                {suggestion}
                                            </button>
                                        ))}
                                    </div>
                                    <p className="text-xs text-slate-500">
                                        Kamu juga bisa minta: &quot;catat makan
                                        siang 25 ribu hari ini&quot;,
                                        &quot;hapus transaksi yang salah
                                        catat&quot;, atau &quot;kembalikan data
                                        yang baru dihapus&quot;.
                                    </p>
                                </div>
                            ) : (
                                messages.map((message, index) => {
                                    const mine = message.role === 'user';
                                    const pendingActions =
                                        message.actions?.length &&
                                        !message.saved
                                            ? message.actions
                                            : null;
                                    const confirmTitle = pendingActions
                                        ? pendingActions.some(
                                              (action) =>
                                                  action.kind ===
                                                      'delete_transaction' ||
                                                  action.kind ===
                                                      'delete_saving' ||
                                                  action.kind ===
                                                      'delete_activity',
                                          )
                                            ? 'Hapus data ini?'
                                            : pendingActions.some(
                                                    (action) =>
                                                        action.kind ===
                                                        'restore_transaction',
                                                )
                                              ? 'Kembalikan data ini?'
                                              : 'Simpan data ini?'
                                        : '';
                                    const confirmLabel = pendingActions
                                        ? pendingActions.some(
                                              (action) =>
                                                  action.kind ===
                                                      'delete_transaction' ||
                                                  action.kind ===
                                                      'delete_saving' ||
                                                  action.kind ===
                                                      'delete_activity',
                                          )
                                            ? 'Hapus'
                                            : pendingActions.some(
                                                    (action) =>
                                                        action.kind ===
                                                        'restore_transaction',
                                                )
                                              ? 'Kembalikan'
                                              : 'Simpan'
                                        : '';

                                    return (
                                        <div
                                            key={`${message.role}-${index}`}
                                            className={`flex flex-col ${
                                                mine
                                                    ? 'items-end'
                                                    : 'items-start'
                                            }`}
                                        >
                                            <div
                                                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-wrap ${
                                                    mine
                                                        ? 'rounded-br-sm bg-brand-600 text-white'
                                                        : 'rounded-bl-sm border border-brand-100 bg-white text-navy-900'
                                                }`}
                                            >
                                                {message.content}
                                            </div>

                                            {canSpeakOutput && !mine ? (
                                                <div className="mt-1 flex items-center gap-1">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            toggleSpeak(
                                                                index,
                                                                message.content,
                                                            )
                                                        }
                                                        title={
                                                            speakingIndex ===
                                                            index
                                                                ? 'Berhenti membaca'
                                                                : 'Bacakan jawaban ini'
                                                        }
                                                        aria-label={
                                                            speakingIndex ===
                                                            index
                                                                ? 'Berhenti membaca jawaban ini'
                                                                : 'Bacakan jawaban ini dengan suara'
                                                        }
                                                        aria-pressed={
                                                            speakingIndex ===
                                                            index
                                                        }
                                                        className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-xs transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                                                            speakingIndex ===
                                                            index
                                                                ? 'text-brand-700'
                                                                : 'text-slate-400 hover:text-navy-900'
                                                        }`}
                                                    >
                                                        <i
                                                            className={`fa-solid ${
                                                                speakingIndex ===
                                                                index
                                                                    ? 'fa-stop'
                                                                    : 'fa-volume-high'
                                                            }`}
                                                            aria-hidden="true"
                                                        />
                                                    </button>
                                                    {speakingIndex === index ? (
                                                        <EqualizerBars active />
                                                    ) : null}
                                                </div>
                                            ) : null}

                                            {pendingActions ? (
                                                <div className="mt-2 w-full max-w-[92%] rounded-xl border border-brand-200 bg-white p-3 shadow-sm">
                                                    <p className="text-xs font-semibold text-navy-900">
                                                        {confirmTitle}
                                                    </p>
                                                    <ul className="mt-2 space-y-1.5">
                                                        {pendingActions.map(
                                                            (
                                                                action,
                                                                position,
                                                            ) => (
                                                                <li
                                                                    key={
                                                                        position
                                                                    }
                                                                    className="flex gap-1.5 text-xs text-slate-600"
                                                                >
                                                                    <i
                                                                        className={`fa-solid mt-0.5 ${actionIcon(action)}`}
                                                                        aria-hidden="true"
                                                                    />
                                                                    <span>
                                                                        {actionLabel(
                                                                            action,
                                                                        )}
                                                                    </span>
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                    <div className="mt-3 flex gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                void saveActions(
                                                                    index,
                                                                )
                                                            }
                                                            disabled={
                                                                saving !== null
                                                            }
                                                            className="flex-1 cursor-pointer rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
                                                        >
                                                            {saving === index
                                                                ? 'Memproses...'
                                                                : confirmLabel}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                dismissActions(
                                                                    index,
                                                                )
                                                            }
                                                            disabled={
                                                                saving !== null
                                                            }
                                                            className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
                                                        >
                                                            Batal
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : null}
                                        </div>
                                    );
                                })
                            )}

                            {sending ? (
                                <div className="flex justify-start">
                                    <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-brand-100 bg-white px-3.5 py-3 text-slate-400">
                                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.2s]" />
                                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.1s]" />
                                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
                                    </div>
                                </div>
                            ) : null}

                            {error ? (
                                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                                    {error}
                                </p>
                            ) : null}
                        </div>

                        <form
                            onSubmit={submit}
                            className="flex items-end gap-2 border-t border-brand-100 bg-white px-3 py-3"
                        >
                            {listening ? (
                                <EqualizerBars active level={level} />
                            ) : null}
                            {canSpeakInput ? (
                                <button
                                    type="button"
                                    onClick={handleMicPress}
                                    title={
                                        listening
                                            ? 'Klik untuk berhenti'
                                            : 'Klik untuk bicara'
                                    }
                                    aria-label={
                                        listening
                                            ? 'Berhenti merekam'
                                            : 'Bicara ke asisten'
                                    }
                                    aria-pressed={listening}
                                    className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                                        listening
                                            ? 'animate-pulse bg-red-500 text-white'
                                            : 'border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-navy-900'
                                    }`}
                                >
                                    <i
                                        className={`fa-solid ${
                                            listening
                                                ? 'fa-stop'
                                                : 'fa-microphone'
                                        }`}
                                        aria-hidden="true"
                                    />
                                </button>
                            ) : null}
                            <textarea
                                ref={inputRef}
                                value={input}
                                rows={1}
                                onChange={(event) => {
                                    setInput(event.target.value);
                                }}
                                onKeyDown={(event) => {
                                    if (
                                        event.key === 'Enter' &&
                                        !event.shiftKey
                                    ) {
                                        event.preventDefault();
                                        event.currentTarget.form?.requestSubmit();
                                    }
                                }}
                                maxLength={2000}
                                placeholder={
                                    listening
                                        ? 'Silakan bicara...'
                                        : 'Tanya soal keuanganmu...'
                                }
                                aria-label="Pertanyaan untuk asisten AI"
                                className="no-scrollbar max-h-[40vh] min-h-10 min-w-0 flex-1 resize-none overflow-y-auto rounded-xl border border-slate-200 px-3 py-2.5 text-sm leading-5 text-navy-900 transition outline-none placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                            />
                            <button
                                type="submit"
                                disabled={sending || input.trim() === ''}
                                aria-label="Kirim pertanyaan"
                                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-brand-600 text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <i
                                    className="fa-solid fa-paper-plane"
                                    aria-hidden="true"
                                />
                            </button>
                        </form>
                    </motion.section>
                ) : null}
            </AnimatePresence>
        </>
    );
}

function EqualizerBars({
    active = false,
    level = 0,
}: {
    active?: boolean;
    level?: number;
}) {
    const animated = active && level === 0;

    return (
        <div
            className="flex h-4 shrink-0 items-end gap-[3px]"
            aria-hidden="true"
        >
            {[0.45, 0.75, 1, 0.65].map((factor, index) => (
                <motion.span
                    key={index}
                    className="w-1 rounded-full bg-brand-600"
                    animate={
                        animated
                            ? { height: [5, 13, 7, 15, 5] }
                            : {
                                  height: Math.max(
                                      4,
                                      Math.round(level * 16 * factor),
                                  ),
                              }
                    }
                    transition={
                        animated
                            ? {
                                  duration: 1,
                                  repeat: Infinity,
                                  delay: index * 0.1,
                                  ease: 'easeInOut',
                              }
                            : { duration: 0.08 }
                    }
                />
            ))}
        </div>
    );
}
