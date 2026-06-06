import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { ROUTES, WELCOME } from "../constants/content";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-surface px-5 pb-10 font-rubik">
      <section className="mx-auto flex min-h-screen max-w-[375px] flex-col justify-end">
        <h1 className="mb-2 text-[28px] font-medium leading-snug text-dark">{WELCOME.heading}</h1>
        <p className="mb-8 text-[18px] leading-[26px] text-dark/60">{WELCOME.subtext}</p>
        <Button label={WELCOME.createBtn} variant="primary" onClick={() => navigate(ROUTES.register)} />
        <div className="mt-3">
          <Button label={WELCOME.loginBtn} variant="secondary" onClick={() => navigate(ROUTES.login)} />
        </div>
      </section>
    </main>
  );
}
