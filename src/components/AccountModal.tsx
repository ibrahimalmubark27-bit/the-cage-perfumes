import { useState, type FormEvent } from "react";
import { useStore } from "../store";
import { CloseIcon } from "./Icons";
import { Logo } from "./Logo";
import { Modal } from "./Modal";
import { Button } from "./ui";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FIELD =
  "w-full border-b border-ink-900/25 bg-transparent py-3 text-base text-ink-900 outline-none transition-colors duration-300 focus:border-gold-500";

export function AccountModal() {
  const { accountOpen, closeAccount, t, notify } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError(true);
      return;
    }
    closeAccount();
    notify(t.account.welcome);
    setEmail("");
    setPassword("");
    setError(false);
  };

  return (
    <Modal open={accountOpen} onClose={closeAccount} label={t.account.title} className="max-w-md">
      <div className="relative rounded-t-3xl bg-cream-50 p-8 shadow-lift sm:rounded-3xl sm:p-10">
        <button
          type="button"
          onClick={closeAccount}
          aria-label={t.common.close}
          className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-ink-900 transition-colors duration-200 hover:bg-cream-200"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <Logo className="h-16 w-auto text-ink-900" />
        <h2 className="mt-6 font-display text-4xl leading-tight text-ink-900">{t.account.title}</h2>
        <p className="mt-3 text-base leading-relaxed text-ink-500">{t.account.text}</p>

        <form onSubmit={submit} noValidate className="mt-8 space-y-6">
          <div>
            <label htmlFor="account-email" className="text-sm text-ink-700">
              {t.account.email}
            </label>
            <input
              id="account-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              dir="ltr"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(false);
              }}
              aria-invalid={error}
              className={`${FIELD} text-start`}
            />
          </div>

          <div>
            <label htmlFor="account-password" className="text-sm text-ink-700">
              {t.account.password}
            </label>
            <input
              id="account-password"
              type="password"
              autoComplete="current-password"
              dir="ltr"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${FIELD} text-start`}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-gold-600">
              {t.account.invalid}
            </p>
          )}

          <Button type="submit" variant="solid" arrow={false} className="w-full">
            {t.account.submit}
          </Button>
        </form>

        <button
          type="button"
          onClick={closeAccount}
          className="mt-6 w-full py-2 text-sm text-ink-500 underline-offset-4 transition-colors duration-200 hover:text-ink-900 hover:underline"
        >
          {t.account.guest}
        </button>
      </div>
    </Modal>
  );
}
