export type Lead = {
  /** Телефон в виде, который ввёл пользователь */
  phone: string;
  name?: string;
  comment?: string;
  /** Откуда пришла заявка: quiz, contacts, callback */
  source: string;
  /** Ответы квиза, если заявка из него */
  details?: Record<string, string>;
  /** Согласие на обработку ПДн (чекбокс в форме) */
  consent: boolean;
  /** Honeypot: люди это поле не видят, боты заполняют */
  website_url: string;
};

async function solveLeadChallenge() {
  const response = await fetch("/api/lead/", { cache: "no-store", signal: AbortSignal.timeout(10000) });
  if (!response.ok) return null;
  const challenge = await response.json();
  // altcha-lib нужен только при отправке заявки, поэтому грузим его по требованию, а не в основной JS
  const [{ solveChallenge }, { deriveKey }] = await Promise.all([
    import("altcha-lib"),
    import("altcha-lib/algorithms/web/pbkdf2"),
  ]);
  const solution = await solveChallenge({ challenge, deriveKey, timeout: 10000 });
  return solution && { challenge, solution };
}

/**
 * Отправляет заявку на серверный маршрут /api/lead, который уже пишет письмо по SMTP.
 * Пароль почты живёт только в переменных окружения на сервере и в браузер не попадает.
 */
export async function submitLead(lead: Lead): Promise<void> {
  const altcha = await solveLeadChallenge().catch(() => null);
  if (!altcha) {
    throw new Error("Не удалось выполнить проверку. Попробуйте ещё раз или позвоните нам.");
  }

  const response = await fetch("/api/lead/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, altcha }),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(data?.error ?? "Не удалось отправить заявку");
  }
}
