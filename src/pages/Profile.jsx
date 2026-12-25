import { useState } from "react";
import { Lock, Mail, Trash2, UserRound } from "lucide-react";
import Button from "../components/Button";
import HealthCard from "../components/HealthCard";
import InputField from "../components/InputField";
import PageHeader from "../components/PageHeader";
import { GOALS } from "../data/meals";
import { useAuth } from "../context/AuthContext";
import { useHealth } from "../context/HealthContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import {
  compact,
  required,
  validateChoice,
  validateConfirm,
  validateEmail,
  validateName,
  validateNumber,
  validatePassword,
} from "../utils/validation";

// Optional fields are only validated when the user filled them in.
const optional = (value, validator) =>
  String(value).trim() === "" ? null : validator(value);

export default function Profile() {
  const { t } = useLanguage();
  const { user, updateAccount, changePassword, resetAllData } = useAuth();
  const { profile, updateProfile, clearHealthData } = useHealth();
  const { notify } = useToast();

  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    age: String(profile.age ?? ""),
    gender: profile.gender || "",
    height: String(profile.height ?? ""),
    goal: profile.goal || "",
  });
  const [errors, setErrors] = useState({});
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwErrors, setPwErrors] = useState({});

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };
  const onPwChange = (e) => {
    setPw({ ...pw, [e.target.name]: e.target.value });
    setPwErrors({ ...pwErrors, [e.target.name]: null });
  };

  const onSave = (e) => {
    e.preventDefault();
    const found = compact({
      name: validateName(form.name),
      email: validateEmail(form.email),
      age: optional(form.age, (v) => validateNumber(v, 2, 120)),
      height: optional(form.height, (v) => validateNumber(v, 50, 250)),
    });
    setErrors(found);
    if (Object.keys(found).length) return;
    const account = updateAccount({ name: form.name, email: form.email });
    if (!account.ok) return setErrors({ email: { key: account.error } });
    updateProfile({
      age: form.age === "" ? "" : Number(form.age),
      gender: form.gender,
      height: form.height === "" ? "" : Number(form.height),
      goal: form.goal,
    });
    notify(t("toast.profileSaved"));
  };

  const onChangePassword = async (e) => {
    e.preventDefault();
    const found = compact({
      current: required(pw.current),
      next: validatePassword(pw.next),
      confirm: validateConfirm(pw.next, pw.confirm),
    });
    setPwErrors(found);
    if (Object.keys(found).length) return;
    const result = await changePassword(pw);
    if (!result.ok) return setPwErrors({ current: { key: result.error } });
    setPw({ current: "", next: "", confirm: "" });
    notify(t("toast.passwordChanged"));
  };

  const onClear = () => {
    if (!window.confirm(t("profile.data.clearConfirm"))) return;
    clearHealthData();
    notify(t("toast.dataCleared"));
  };
  const onReset = () => {
    if (window.confirm(t("profile.data.resetConfirm"))) resetAllData();
  };

  return (
    <>
      <PageHeader title={t("profile.title")} subtitle={t("profile.subtitle")} />
      <div className="space-y-6">
        <HealthCard title={t("profile.personal")} icon={UserRound}>
          <form onSubmit={onSave} noValidate className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <InputField
                label={t("profile.fullName")}
                name="name"
                icon={UserRound}
                value={form.name}
                onChange={onChange}
                error={errors.name}
              />
              <InputField
                label={t("profile.email")}
                name="email"
                type="email"
                icon={Mail}
                value={form.email}
                onChange={onChange}
                error={errors.email}
              />
              <InputField
                label={t("common.age")}
                name="age"
                type="number"
                inputMode="numeric"
                value={form.age}
                onChange={onChange}
                error={errors.age}
              />
              <InputField
                label={t("common.gender")}
                name="gender"
                as="select"
                value={form.gender}
                onChange={onChange}
              >
                <option value="">{t("common.select")}</option>
                <option value="male">{t("common.male")}</option>
                <option value="female">{t("common.female")}</option>
              </InputField>
              <InputField
                label={t("common.height")}
                name="height"
                type="number"
                inputMode="decimal"
                value={form.height}
                onChange={onChange}
                error={errors.height}
              />
              <InputField
                label={t("common.goal")}
                name="goal"
                as="select"
                value={form.goal}
                onChange={onChange}
              >
                <option value="">{t("goals.none")}</option>
                {GOALS.map((g) => (
                  <option key={g} value={g}>
                    {t(`goals.${g}`)}
                  </option>
                ))}
              </InputField>
            </div>
            <Button type="submit">{t("profile.saveChanges")}</Button>
          </form>
        </HealthCard>

        <HealthCard
          title={`${t("profile.account")}: ${t("profile.password.title")}`}
          icon={Lock}
        >
          <form
            onSubmit={onChangePassword}
            noValidate
            className="grid max-w-md gap-4"
          >
            <InputField
              label={t("profile.password.current")}
              name="current"
              type="password"
              autoComplete="current-password"
              value={pw.current}
              onChange={onPwChange}
              error={pwErrors.current}
            />
            <InputField
              label={t("profile.password.new")}
              name="next"
              type="password"
              autoComplete="new-password"
              hint={t("auth.passwordHint")}
              value={pw.next}
              onChange={onPwChange}
              error={pwErrors.next}
            />
            <InputField
              label={t("profile.password.confirm")}
              name="confirm"
              type="password"
              autoComplete="new-password"
              value={pw.confirm}
              onChange={onPwChange}
              error={pwErrors.confirm}
            />
            <div>
              <Button type="submit" variant="secondary">
                {t("profile.password.change")}
              </Button>
            </div>
          </form>
        </HealthCard>

        <HealthCard title={t("profile.data.title")} icon={Trash2}>
          <p className="text-sm text-muted">{t("profile.data.text")}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="outlineDanger" onClick={onClear}>
              {t("profile.data.clear")}
            </Button>
            <Button variant="danger" onClick={onReset}>
              {t("profile.data.reset")}
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted">
            {t("profile.data.resetNote")}
          </p>
        </HealthCard>
      </div>
    </>
  );
}
