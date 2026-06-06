import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/InputField";
import { LOGIN, ROUTES } from "../constants/content";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="min-h-screen bg-surface px-5 pt-10 font-rubik">
      <section className="mx-auto max-w-[375px]">
        <h1 className="mb-3 whitespace-pre-line text-[28px] font-medium leading-[36px] text-dark">{LOGIN.heading}</h1>
        <p className="mb-6 text-[18px] leading-[26px] text-dark/60">{LOGIN.subtext}</p>
        <div className="space-y-4">
          <InputField
            id="email"
            label={LOGIN.emailLabel}
            placeholder={LOGIN.emailPlaceholder}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <InputField
            id="password"
            label={LOGIN.passwordLabel}
            placeholder={LOGIN.passwordPlaceholder}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>
        <div className="mt-6">
          <Button label={LOGIN.loginBtn} variant="disabled" onClick={() => navigate(ROUTES.account)} />
        </div>
      </section>
    </main>
  );
}
