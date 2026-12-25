import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Lock, Mail, UserRound } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import Button from "../components/Button";
import InputField from "../components/InputField";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import {
  compact,
  validateConfirm,
  validateEmail,
  validateName,
  validatePassword,
} from "../utils/validation";

export default function Register() {
  const { user, register } = useAuth();
  const { t } = useLanguage();
  const { notify } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = compact({
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirm: validateConfirm(form.password, form.confirm),
    });
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    const result = await register(form);
    setBusy(false);
    if (!result.ok) return setErrors({ email: { key: result.error } }); // duplicate email
    notify(t("toast.registered"));
    navigate("/dashboard", { replace: true });
  };

  return (
    <AuthLayout
      title={t("auth.registerTitle")}
      subtitle={t("auth.registerSubtitle")}
      footer={
        <>
          {t("auth.haveAccount")}{" "}
          <Link
            to="/login"
            className="font-semibold text-primary-dark hover:underline"
          >
            {t("nav.login")}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <InputField
          label={t("auth.name")}
          name="name"
          autoComplete="name"
          icon={UserRound}
          value={form.name}
          onChange={onChange}
          error={errors.name}
        />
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
          autoComplete="new-password"
          icon={Lock}
          hint={t("auth.passwordHint")}
          value={form.password}
          onChange={onChange}
          error={errors.password}
        />
        <InputField
          label={t("auth.confirmPassword")}
          name="confirm"
          type="password"
          autoComplete="new-password"
          icon={Lock}
          value={form.confirm}
          onChange={onChange}
          error={errors.confirm}
        />
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? t("common.loading") : t("auth.registerButton")}
        </Button>
      </form>
    </AuthLayout>
  );
}
