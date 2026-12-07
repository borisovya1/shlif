"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type MouseEvent } from "react";

import { MaxIcon, PhoneIcon } from "@/components/ui/icons";
import {
  getConsentSnapshot,
  getSettingsRequestedSnapshot,
  parseConsent,
  subscribeConsent,
} from "@/lib/cookie-consent";
import { site } from "@/lib/site";

// На сервере состояние согласия неизвестно — считаем баннер открытым и панель не показываем
const getServerConsent = () => undefined;
const getServerRequested = () => false;

// Next.js не прокручивает повторно, если хеш в адресе уже совпадает с href
function scrollToQuiz(event: MouseEvent<HTMLAnchorElement>) {
  const quiz = document.getElementById("quiz");
  if (!quiz) return;
  event.preventDefault();
  quiz.scrollIntoView({ block: "start" });
  if (window.location.hash !== "#quiz") window.history.pushState(null, "", "/#quiz");
}

/**
 * Липкая панель действий для мобильных: «Позвонить / Max / Рассчитать».
 * Появляется после первого экрана и не показывается, пока открыт баннер cookie
 * (состояние баннера только читается из lib/cookie-consent).
 */
export default function MobileActionBar() {
  const raw = useSyncExternalStore(subscribeConsent, getConsentSnapshot, getServerConsent);
  const requested = useSyncExternalStore(
    subscribeConsent,
    getSettingsRequestedSnapshot,
    getServerRequested,
  );
  const cookieBannerOpen = raw === undefined || parseConsent(raw) === null || requested;

  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setPastHero(window.scrollY > window.innerHeight * 0.75);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const visible = pastHero && !cookieBannerOpen;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-bark-200 bg-bark-50/[0.97] px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(16_13_11/0.08)] backdrop-blur-xl transition-transform duration-300 ease-out lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <nav aria-label="Быстрая связь" className="mx-auto grid max-w-md grid-cols-[auto_auto_1fr] gap-2">
        <a
          href={site.phone.href}
          aria-label={`Позвонить: ${site.phone.display}`}
          className="flex h-12 items-center gap-2 rounded-full border border-bark-300 px-4 text-[15px] font-semibold text-bark-900 transition active:bg-bark-100"
        >
          <PhoneIcon className="h-5 w-5 text-copper-600" />
          <span className="hidden min-[400px]:inline">Позвонить</span>
        </a>
        <a
          href={site.max.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать в Max"
          className="flex h-12 items-center gap-2 rounded-full border border-bark-300 px-4 text-[15px] font-semibold text-bark-900 transition active:bg-bark-100"
        >
          <MaxIcon className="h-5 w-5 text-copper-600" />
          <span className="hidden min-[400px]:inline">Max</span>
        </a>
        <Link href="/#quiz" onClick={scrollToQuiz} className="btn btn-primary h-12 px-4 text-[15px]">
          Рассчитать
        </Link>
      </nav>
    </div>
  );
}
