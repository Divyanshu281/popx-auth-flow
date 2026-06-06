import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AccountSettingsPage from "./pages/AccountSettingsPage";
import { ROUTES } from "./constants/content";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import WelcomePage from "./pages/WelcomePage";

function App() {
  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      <Routes>
        <Route path={ROUTES.welcome} element={<WelcomePage />} />
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route path={ROUTES.register} element={<RegisterPage />} />
        <Route path={ROUTES.account} element={<AccountSettingsPage />} />
        <Route path={ROUTES.fallback} element={<Navigate to={ROUTES.welcome} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
