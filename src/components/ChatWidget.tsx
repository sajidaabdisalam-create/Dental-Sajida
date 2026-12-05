import {
  CalendarCheck,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {type FormEvent, useEffect, useRef, useState} from 'react';
import type {
  ClinicInfo,
  DentalService,
  Doctor,
  Language,
} from '../types/clinic';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface ChatWidgetProps {
  clinicInfo: ClinicInfo;
  services: DentalService[];
  doctors: Doctor[];
  language: Language;
  onBookClick: () => void;
}

const CHAT_COPY: Record<
  Language,
  {
    openLabel: string;
    closeLabel: string;
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    sendLabel: string;
    typing: string;
    bookCta: string;
    errorFallback: string;
    quickPrompts: string[];
  }
> = {
  kg: {
    openLabel: 'Онлайн консультантты ачуу',
    closeLabel: 'Чатты жабуу',
    title: 'Клиниканын консультанты',
    subtitle: 'Кызматтар, баалар (KGS) жана жазылуу боюнча жардам',
    welcome:
      'Саламатсызбы! Мен сизге тиш дарылоо кызматтары, KGS баалары, дарыгерлер жана кабыл алууга жазылуу тууралуу жооп берүүгө даярмын.',
    placeholder: 'Сурооңузду жазыңыз...',
    sendLabel: 'Жөнөтүү',
    typing: 'Жооп даярдалууда...',
    bookCta: 'Кабыл алууга жазылуу',
    errorFallback: 'Жооп алууда ката кетти. Кайра аракет кылып көрүңүз.',
    quickPrompts: [
      'Имплант баасы канча?',
      'Тиш тазалоо кантип өтөт?',
      'Иштөө убактысы жана дарек',
    ],
  },
  ru: {
    openLabel: 'Открыть онлайн-консультанта',
    closeLabel: 'Закрыть чат',
    title: 'Консультант клиники',
    subtitle: 'Услуги, цены (KGS) и помощь с записью',
    welcome:
      'Здравствуйте! Подскажу стоимость процедур в сомах (KGS), расскажу о врачах, графике работы и помогу записаться на приём.',
    placeholder: 'Задайте ваш вопрос...',
    sendLabel: 'Отправить',
    typing: 'Печатает ответ...',
    bookCta: 'Записаться на приём',
    errorFallback: 'Не удалось получить ответ. Попробуйте ещё раз.',
    quickPrompts: [
      'Сколько стоит имплант?',
      'Как проходит чистка AirFlow?',
      'Адрес и часы работы клиники',
    ],
  },
  en: {
    openLabel: 'Open clinic chat assistant',
    closeLabel: 'Close chat',
    title: 'Clinic Coordinator',
    subtitle: 'Services, KGS fees & appointment assistance',
    welcome:
      'Hello! Ask me about our dental procedures, KGS pricing, specialist doctors, working hours, or scheduling your visit.',
    placeholder: 'Ask a question...',
    sendLabel: 'Send',
    typing: 'Preparing reply...',
    bookCta: 'Book Appointment',
    errorFallback: 'Could not get a response right now. Please try again.',
    quickPrompts: [
      'How much are implants?',
      'What does cleaning include?',
      'Clinic address and hours',
    ],
  },
};

export function ChatWidget({
  clinicInfo,
  services,
  doctors,
  language,
  onBookClick,
}: ChatWidgetProps) {
  const copy = CHAT_COPY[language];
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  const sendMessage = async (textToSend: string) => {
    const cleanText = textToSend.trim();
    if (!cleanText || isLoading) return;

    setErrorText(null);
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: cleanText,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          language,
          messages: nextHistory.map((m) => ({role: m.role, text: m.text})),
          clinicContext: {
            clinicName: clinicInfo.name,
            address: clinicInfo.address[language],
            phone: clinicInfo.phone,
            workingHours: clinicInfo.workingHours[language],
            services: services.map((s) => ({
              title: s.title[language],
              priceKgs: s.priceKgs,
              durationMinutes: s.durationMinutes,
            })),
            doctors: doctors.map((d) => ({
              fullName: d.fullName,
              specialty: d.specialty[language],
              experienceYears: d.experienceYears,
            })),
          },
        }),
      });

      const rawBody = await response.text();
      let data: {reply?: string; error?: string} = {};
      try {
        data = JSON.parse(rawBody) as {reply?: string; error?: string};
      } catch {
        data = {};
      }
      if (!response.ok || !data.reply) {
        throw new Error(data.error || copy.errorFallback);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m_${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : '';
      const isBusy =
        rawMsg.includes('high demand') ||
        rawMsg.includes('UNAVAILABLE') ||
        rawMsg.includes('503');
      setErrorText(isBusy ? copy.errorFallback : rawMsg || copy.errorFallback);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen ? (
        <section
          aria-label={copy.title}
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[380px] max-h-[75vh] bg-white border border-[#DCECF2] rounded-3xl shadow-xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-[#0D9488] text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold truncate">{copy.title}</h2>
                <p className="text-[11px] text-teal-100 truncate">
                  {copy.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={copy.closeLabel}
              className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7FBFD]"
          >
            {/* Welcome Bubble */}
            <div className="bg-white border border-[#DCECF2] rounded-2xl rounded-tl-sm px-4 py-3 text-xs sm:text-sm text-[#0F2430] leading-relaxed max-w-[90%]">
              {copy.welcome}
            </div>

            {/* Quick Prompts when conversation is empty */}
            {messages.length === 0 ? (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {copy.quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="text-left px-3 py-1.5 rounded-full bg-white border border-[#DCECF2] text-xs font-medium text-[#0D9488] hover:border-[#0D9488] hover:bg-[#EFFAF6] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            ) : null}

            {/* Chat History */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#0D9488] text-white rounded-2xl rounded-tr-sm'
                      : 'bg-white border border-[#DCECF2] text-[#0F2430] rounded-2xl rounded-tl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isLoading ? (
              <div className="flex justify-start">
                <div className="bg-white border border-[#DCECF2] text-[#4A6572] rounded-2xl rounded-tl-sm px-4 py-2.5 text-xs">
                  {copy.typing}
                </div>
              </div>
            ) : null}

            {errorText ? (
              <div
                role="alert"
                className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl px-3.5 py-2.5 text-xs"
              >
                {errorText}
              </div>
            ) : null}
          </div>

          {/* Quick Booking Bar */}
          <div className="px-4 py-2 bg-white border-t border-[#EEF7FA] flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onBookClick();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>{copy.bookCta}</span>
            </button>
            <a
              href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
              className="font-mono-tabular text-[11px] font-medium text-[#4A6572] hover:text-[#0F2430]"
            >
              {clinicInfo.phone}
            </a>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#DCECF2] flex items-center gap-2"
          >
            <input
              type="text"
              maxLength={1000}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.placeholder}
              aria-label={copy.placeholder}
              className="flex-1 px-4 py-2.5 rounded-full bg-[#F7FBFD] border border-[#DCECF2] text-xs sm:text-sm text-[#0F2430] placeholder:text-[#7B95A3] focus:outline-none focus:border-[#0D9488]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label={copy.sendLabel}
              className="w-10 h-10 rounded-full bg-[#0D9488] text-white flex items-center justify-center hover:bg-[#0F766E] disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      ) : null}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? copy.closeLabel : copy.openLabel}
        aria-expanded={isOpen}
        className="w-14 h-14 rounded-full bg-[#0D9488] text-white shadow-lg hover:bg-[#0F766E] transition-transform duration-150 hover:scale-105 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>
    </div>
  );
}
