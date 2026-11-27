import { useEffect, useState } from "react";
import { X, Sparkles, Calendar, MapPin, ArrowUpRight, Clock } from "lucide-react";

const PONTTE_EVENT_URL = "https://pontte.hu/esemeny/csendesitsd-le-a-fejedben-levo-zajt";
const EVENT_END_ISO = "2026-11-28T19:00:00+01:00";
const SESSION_DISMISS_KEY = "soulritual_live_meditation_nov28_dismissed";

export default function LiveEventPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const [isToday, setIsToday] = useState(false);

  useEffect(() => {
    const now = new Date();
    const end = new Date(EVENT_END_ISO);
    if (now >= end) {
      setIsExpired(true);
      return;
    }

    // Ha már november 28. van, "Ma 17:00-kor", egyébként "Holnap"
    if (now.getFullYear() === 2026 && now.getMonth() === 10 && now.getDate() === 28) {
      setIsToday(true);
    }

    if (sessionStorage.getItem(SESSION_DISMISS_KEY)) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, []);

  if (isExpired) return null;

  function handleDismiss() {
    sessionStorage.setItem(SESSION_DISMISS_KEY, "1");
    setIsOpen(false);
  }

  const dayWord = isToday ? "Ma 17:00-kor" : "Holnap (szombat 17:00)";

  return (
    <>
      {/* Lebegő emlékeztető gomb a jobb alsó sarokban, ha bezárta a felugró ablakot */}
      {!isOpen && (
        <div className="fixed bottom-5 right-5 z-40">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border-2 border-gold bg-earth/95 px-4 py-2.5 text-xs font-semibold text-cream shadow-xl backdrop-blur-md transition hover:bg-gold cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-gold-soft animate-pulse" />
            <span>Ne felejtsd: {isToday ? "Ma" : "Holnap"} élő meditáció · Jegyek</span>
          </button>
        </div>
      )}

      {/* Felugró ablak (Popup Modal) */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Élő meditáció emlékeztető"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={handleDismiss}
            className="fixed inset-0 bg-earth/75 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border-2 border-gold/60 bg-cream text-earth shadow-2xl">
            {/* Felső sötétbarna-arany fejléc sáv */}
            <div className="bg-gradient-to-r from-earth via-earth to-earth/95 px-6 py-4 text-cream flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
                <Sparkles className="h-4 w-4 text-gold" />
                <span>Ne felejtsd! · {dayWord} élő meditáció</span>
              </div>
              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Bezárás"
                className="grid h-8 w-8 place-items-center rounded-full text-cream/70 transition hover:bg-white/10 hover:text-cream cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="inline-block rounded-full bg-gold/15 border border-gold/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-earth">
                  🧘 Mentális Reset · Élő vezetett este Budapesten
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl leading-snug text-earth">
                  Csendesítsd le a <em className="italic text-gold">fejedben lévő zajt</em>
                </h2>
                <p className="mt-1.5 font-display text-sm italic text-earth/75">
                  Vezetett stresszoldó és önismereti este Erdélyi Izabellával
                </p>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-earth/80">
                2 óra valódi csend, fekvő testi mélyrelaxáció, a valódi stresszforrásod
                felkutatása és elengedése, valamint a saját belső egyensúly-üzeneted megtalálása —
                előképzettség és beszélgetési kényszer nélkül.
              </p>

              {/* Időpont és helyszín doboz */}
              <div className="rounded-2xl border border-gold/30 bg-linen p-4 space-y-2 text-xs sm:text-sm text-earth/85">
                <div className="flex items-center gap-2.5 font-semibold text-earth">
                  <Calendar className="h-4 w-4 shrink-0 text-gold" />
                  <span>2026. november 28. (szombat)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-gold" />
                  <span>17:00 – 19:00 (2 órás vezetett program)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-gold" />
                  <span>Passion Stúdió · Budapest, Vaskapu utca 26.</span>
                </div>
              </div>

              {/* Gombok */}
              <div className="space-y-2.5 pt-1">
                <a
                  href={PONTTE_EVENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleDismiss}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-earth px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-cream shadow-lg transition hover:bg-gold"
                >
                  <span>Jegyek a pontte.hu oldalán</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleDismiss}
                  className="w-full py-2 text-center text-[11px] font-medium uppercase tracking-widest text-earth/55 transition hover:text-earth cursor-pointer"
                >
                  Tovább a honlapra →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

