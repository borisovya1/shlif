"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";

import { useModals } from "@/components/modals/modal-context";
import { CheckIcon } from "@/components/ui/icons";
import { reachGoal } from "@/lib/metrika";
import { formatPhone, isPhoneComplete } from "@/lib/phone";
import { submitLead } from "@/lib/submitLead";

type LeadFormProps = {
  source: string;
  buttonLabel?: string;
  className?: string;
  tone?: "light" | "dark";
  withName?: boolean;
  details?: Record<string, string>;
};

export default function LeadForm({
  source,
  buttonLabel = "Отправить заявку",
  className = "",
  tone = "light",
  withName = false,
  details,
}: LeadFormProps) {
  const { openSuccess } = useModals();
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const isDark = tone === "dark";
  const formId = useId();

  // ym-disable-keys — Вебвизор Метрики не записывает ввод в эти поля
  const fieldClass = [
    "ym-disable-keys w-full rounded-full border px-5 py-3.5 text-base outline-none transition",
    isDark
      ? "border-white/25 bg-white/10 text-white placeholder:text-white/65 focus:border-copper-300 focus:bg-white/15"
      : "border-bark-300 bg-white text-bark-900 placeholder:text-bark-500 focus:border-copper-500",
  ].join(" ");

  const labelClass = `mb-1.5 block pl-5 text-sm font-semibold ${isDark ? "text-bark-200" : "text-bark-700"}`;

  const checkboxClass = [
    "peer h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-md border-2 transition checked:border-copper-500 checked:bg-copper-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-400",
    isDark ? "border-white/40 bg-white/10" : "border-bark-300 bg-white",
  ].join(" ");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (!isPhoneComplete(phone)) {
      setError("Введите номер телефона полностью");
      return;
    }

    if (!consent) {
      setError("Отметьте согласие на обработку персональных данных");
      return;
    }

    setError(null);
    setPending(true);

    try {
      await submitLead({
        phone,
        name: name || undefined,
        source,
        details,
        consent,
        website_url: String(formData.get("website_url") ?? ""),
      });
      setPhone("");
      setName("");
      setConsent(false);
      // lead_submit — основная цель для Метрики; "lead" оставлен для обратной совместимости
      reachGoal("lead_submit", { source });
      reachGoal("lead", { source });
      openSuccess();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Не удалось отправить заявку. Позвоните нам — мы на связи.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} action="#" className={className} noValidate>
      <input
        type="text"
        name="website_url"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 opacity-0"
      />

      <div className="flex flex-col gap-3">
        {withName ? (
          <div>
            <label htmlFor={`${formId}-name`} className={labelClass}>
              Имя
            </label>
            <input
              id={`${formId}-name`}
              type="text"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Как к вам обращаться"
              autoComplete="name"
              className={fieldClass}
            />
          </div>
        ) : null}

        <div>
          <label htmlFor={`${formId}-phone`} className={labelClass}>
            Телефон
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            name="phone"
            value={phone}
            onChange={(event) => setPhone(formatPhone(event.target.value))}
            onFocus={() => {
              if (!phone) setPhone("+7 (");
            }}
            placeholder="+7 (___) ___-__-__"
            autoComplete="tel"
            aria-invalid={Boolean(error)}
            className={fieldClass}
          />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="btn btn-primary shrink-0 disabled:opacity-60"
        >
          {pending ? "Отправляем…" : buttonLabel}
        </button>
      </div>

      {error ? (
        <p className="mt-3 text-sm font-medium text-red-500" role="alert">
          {error}
        </p>
      ) : null}

      <label
        className={`mt-4 flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed ${
          isDark ? "text-white/80" : "text-bark-600"
        }`}
      >
        <span className="relative mt-0.5 grid shrink-0 place-items-center">
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(event) => {
              setConsent(event.target.checked);
              if (event.target.checked) setError(null);
            }}
            className={checkboxClass}
          />
          <CheckIcon
            className="pointer-events-none absolute h-3.5 w-3.5 text-white opacity-0 transition peer-checked:opacity-100"
            strokeWidth={3}
          />
        </span>
        <span>
          Я даю{" "}
          <Link
            href="/soglasie/"
            target="_blank"
            className="underline underline-offset-2 hover:text-copper-400"
          >
            согласие на обработку персональных данных
          </Link>{" "}
          и ознакомлен(а) с{" "}
          <Link
            href="/politika/"
            target="_blank"
            className="underline underline-offset-2 hover:text-copper-400"
          >
            политикой обработки данных
          </Link>
          .
        </span>
      </label>
    </form>
  );
}
