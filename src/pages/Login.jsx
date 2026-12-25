import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import Button from "../components/Button";
import InputField from "../components/InputField";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import { compact, validateEmail, required } from "../utils/validation";

export default function Login() {
  const { user, login } = useAuth();
  const { t } = useLanguage();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={redirectTo} replace />;

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
    setFormError("");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = compact({
      email: validateEmail(form.email),
      password: required(form.password),
    });
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    const result = await login(form);
    setBusy(false);
    if (!result.ok) return setFormError(result.error);
    notify(t("toast.loggedIn"));
    navigate(redirectTo, { replace: true });
  };

  return (
    <AuthLayout
      title={t("auth.loginTitle")}
      subtitle={t("auth.loginSubtitle")}
      footer={
        <>
          {t("auth.noAccount")}{" "}
          <Link
            to="/register"
            className="font-semibold text-primary-dark hover:underline"
          >
            {t("nav.register")}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {formError && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {t(formError)}
          </p>
        )}
        <InputField
          label={t("auth.email")}
          name="email"
          type="email"
          autoComplete="email"
          icon={Mail}
          value={form.email}
          onChange={onChange}
          error={errors.email}
        />
        <InputField
          label={t("auth.password")}
          name="password"
          type="password"
          autoComplete="current-password"
          icon={Lock}
          value={form.password}
          onChange={onChange}
          error={errors.password}
        />
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? t("common.loading") : t("auth.loginButton")}
        </Button>
      </form>
    </AuthLayout>
  );
}
