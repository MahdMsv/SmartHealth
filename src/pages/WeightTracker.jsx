import { useState } from "react";
import { Plus, Scale, Trash2, TrendingUp } from "lucide-react";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import HealthCard from "../components/HealthCard";
import InputField from "../components/InputField";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import WeightChart from "../components/WeightChart";
import { useHealth } from "../context/HealthContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import {
  compact,
  todayISO,
  validateDate,
  validateNumber,
} from "../utils/validation";

export default function WeightTracker() {
  const { t, formatNumber, formatDate } = useLanguage();
  const {
    weights,
    latestWeight,
    firstWeight,
    weightChange,
    addWeight,
    deleteWeight,
  } = useHealth();
  const { notify } = useToast();
  const [form, setForm] = useState({ weight: "", date: todayISO() });
  const [errors, setErrors] = useState({});

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = compact({
      weight: validateNumber(form.weight, 10, 400),
      date: validateDate(form.date),
    });
    setErrors(found);
    if (Object.keys(found).length) return;
    addWeight(form);
    setForm({ weight: "", date: todayISO() });
    notify(t("toast.weightAdded"));
  };

  const onDelete = (id) => {
    if (!window.confirm(t("weight.confirmDelete"))) return;
    deleteWeight(id);
    notify(t("toast.weightDeleted"));
  };

  const fmt1 = (n) =>
    formatNumber(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const changeText =
    weightChange === null
      ? "—"
      : `${weightChange > 0 ? "+" : ""}${fmt1(weightChange)} ${t("common.kg")}`;

  return (
    <>
      <PageHeader title={t("weight.title")} subtitle={t("weight.subtitle")} />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={Scale}
          label={t("weight.latest")}
          value={
            latestWeight
              ? `${fmt1(latestWeight.weight)} ${t("common.kg")}`
              : "—"
          }
          sub={
            latestWeight ? formatDate(latestWeight.date) : t("common.noData")
          }
        />
        <StatCard
          icon={Scale}
          label={t("weight.start")}
          value={
            firstWeight ? `${fmt1(firstWeight.weight)} ${t("common.kg")}` : "—"
          }
          sub={firstWeight ? formatDate(firstWeight.date) : t("common.noData")}
        />
        <StatCard
          icon={TrendingUp}
          label={t("weight.change")}
          value={<span dir="ltr">{changeText}</span>}
          sub={t("weight.progressNote")}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-5">
        <HealthCard
          className="xl:col-span-2"
          title={t("weight.addTitle")}
          icon={Plus}
        >
          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <InputField
              label={t("common.weight")}
              name="weight"
              type="number"
              inputMode="decimal"
              step="0.1"
              value={form.weight}
              onChange={onChange}
              error={errors.weight}
            />
            <InputField
              label={t("common.date")}
              name="date"
              type="date"
              max={todayISO()}
              value={form.date}
              onChange={onChange}
              error={errors.date}
            />
            <Button type="submit" className="w-full" icon={Plus}>
              {t("weight.addButton")}
            </Button>
          </form>
        </HealthCard>

        <HealthCard
          className="xl:col-span-3"
          title={t("weight.chartTitle")}
          icon={TrendingUp}
        >
          {weights.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted">
              {t("weight.noRecords.text")}
            </p>
          ) : (
            <>
              <WeightChart weights={weights} />
              {weights.length < 2 && (
                <p className="mt-3 text-center text-xs text-muted">
                  {t("weight.chartNeedMore")}
                </p>
              )}
            </>
          )}
        </HealthCard>
      </div>

      <HealthCard className="mt-6" title={t("weight.records")}>
        {weights.length === 0 ? (
          <EmptyState
            icon={Scale}
            title={t("weight.noRecords.title")}
            text={t("weight.noRecords.text")}
          />
        ) : (
          <ul className="divide-y divide-slate-100">
            {[...weights].reverse().map((w) => (
              <li
                key={w.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <span className="text-sm text-muted">{formatDate(w.date)}</span>
                <span className="font-semibold">
                  {fmt1(w.weight)} {t("common.kg")}
                </span>
                <button
                  type="button"
                  onClick={() => onDelete(w.id)}
                  aria-label={t("weight.deleteLabel")}
                  title={t("weight.deleteLabel")}
                  className="rounded-lg p-2 text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </HealthCard>
    </>
  );
}
