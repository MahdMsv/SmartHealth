import { Link } from "react-router-dom";
import {
  Activity,
  Apple,
  Calculator,
  Flame,
  Scale,
  Target,
  TrendingUp,
  UserRound,
} from "lucide-react";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import HealthCard from "../components/HealthCard";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import WeightChart from "../components/WeightChart";
import { useAuth } from "../context/AuthContext";
import { useHealth } from "../context/HealthContext";
import { useLanguage } from "../context/LanguageContext";
import { BMI_COLORS } from "../utils/bmi";

export default function Dashboard() {
  const { t, formatNumber, formatDate } = useLanguage();
  const { user } = useAuth();
  const {
    profile,
    weights,
    latestWeight,
    latestBmi,
    latestCalories,
    activity,
  } = useHealth();

  const fmt1 = (n) =>
    formatNumber(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const hasAnyData = !!(
    latestBmi ||
    latestWeight ||
    latestCalories ||
    profile.goal
  );
  const noData = t("common.noData");

  // Turns a stored activity entry into a translated sentence.
  const describe = (a) => {
    const value = {
      bmi: () => fmt1(a.meta.value),
      calorie: () => formatNumber(a.meta.value),
      weight: () => fmt1(a.meta.value),
      goal: () => t(`goals.${a.meta.goal}`),
    }[a.type];
    return t(
      `dashboard.activity.${a.type}`,
      value ? { value: value() } : undefined,
    );
  };

  return (
    <>
      <PageHeader
        title={t("dashboard.welcome", { name: user.name.split(" ")[0] })}
        subtitle={t("dashboard.subtitle")}
      />

      {!hasAnyData && (
        <div className="mb-6">
          <EmptyState
            icon={Activity}
            title={t("dashboard.empty.title")}
            text={t("dashboard.empty.text")}
            action={
              <>
                <Button to="/bmi" icon={Scale}>
                  {t("nav.bmi")}
                </Button>
                <Button to="/weight" variant="secondary" icon={TrendingUp}>
                  {t("nav.weight")}
                </Button>
              </>
            }
          />
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Scale}
          label={t("dashboard.bmi")}
          value={latestBmi ? fmt1(latestBmi.bmi) : "—"}
          accent={
            latestBmi?.category ? BMI_COLORS[latestBmi.category] : undefined
          }
          sub={
            latestBmi
              ? latestBmi.category
                ? `${t(`bmi.categories.${latestBmi.category}`)} · ${t("dashboard.savedOn", { date: formatDate(latestBmi.date) })}`
                : t("dashboard.bmiNoCategory")
              : noData
          }
        />
        <StatCard
          icon={TrendingUp}
          label={t("dashboard.weight")}
          value={
            latestWeight
              ? `${fmt1(latestWeight.weight)} ${t("common.kg")}`
              : "—"
          }
          sub={latestWeight ? formatDate(latestWeight.date) : noData}
        />
        <StatCard
          icon={Flame}
          label={t("dashboard.calories")}
          value={
            latestCalories
              ? `${formatNumber(latestCalories.tdee)} ${t("common.kcal")}`
              : "—"
          }
          sub={latestCalories ? t("dashboard.estimateNote") : noData}
        />
        <StatCard
          icon={Target}
          label={t("dashboard.goal")}
          value={
            profile.goal ? t(`goals.${profile.goal}`) : t("dashboard.notSet")
          }
          sub={
            profile.goal ? null : (
              <Link
                to="/nutrition"
                className="font-medium text-primary-dark hover:underline"
              >
                {t("dashboard.setGoal")}
              </Link>
            )
          }
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <HealthCard
          className="xl:col-span-2"
          title={t("dashboard.chartTitle")}
          icon={TrendingUp}
          action={
            <Button to="/weight" variant="ghost" size="sm">
              {t("nav.weight")}
            </Button>
          }
        >
          {weights.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted">
              {t("dashboard.chartEmpty")}
            </p>
          ) : (
            <WeightChart weights={weights} height={260} />
          )}
        </HealthCard>

        <HealthCard
          title={t("dashboard.profileSummary")}
          icon={UserRound}
          action={
            <Button to="/profile" variant="ghost" size="sm">
              {t("nav.profile")}
            </Button>
          }
        >
          <dl className="space-y-3 text-sm">
            {[
              [t("profile.fullName"), user.name],
              [t("profile.email"), user.email],
              [
                t("common.age"),
                profile.age
                  ? `${formatNumber(profile.age)} ${t("common.years")}`
                  : "—",
              ],
              [
                t("common.gender"),
                profile.gender ? t(`common.${profile.gender}`) : "—",
              ],
              [
                t("common.height").replace(/\s*\(.*\)/, ""),
                profile.height
                  ? `${formatNumber(profile.height)} ${t("common.cm")}`
                  : "—",
              ],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-4 border-b border-slate-100 pb-2 last:border-0"
              >
                <dt className="text-muted">{label}</dt>
                <dd className="min-w-0 truncate font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </HealthCard>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <HealthCard title={t("dashboard.recentActivity")} icon={Activity}>
          {activity.length === 0 ? (
            <p className="text-sm text-muted">{t("dashboard.noActivity")}</p>
          ) : (
            <ul className="space-y-3">
              {activity.slice(0, 6).map((a) => (
                <li key={a.id} className="flex items-start gap-3 text-sm">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <div>
                    <p>{describe(a)}</p>
                    <p className="text-xs text-muted">
                      {formatDate(a.at, {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </HealthCard>

        <HealthCard title={t("dashboard.quickActions")} icon={Calculator}>
          <div className="grid gap-3 sm:grid-cols-2">
            <Button to="/bmi" variant="secondary" icon={Scale}>
              {t("nav.bmi")}
            </Button>
            <Button to="/calories" variant="secondary" icon={Flame}>
              {t("nav.calories")}
            </Button>
            <Button to="/nutrition" variant="secondary" icon={Apple}>
              {t("nav.nutrition")}
            </Button>
            <Button to="/weight" variant="secondary" icon={TrendingUp}>
              {t("nav.weight")}
            </Button>
          </div>
        </HealthCard>
      </div>
    </>
  );
}
