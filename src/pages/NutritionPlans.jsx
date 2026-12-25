import { useState } from "react";
import { Check, Flame, Scale, TrendingUp } from "lucide-react";
import Button from "../components/Button";
import Disclaimer from "../components/Disclaimer";
import MealCard from "../components/MealCard";
import PageHeader from "../components/PageHeader";
import { GOALS, MEAL_PLANS, MEAL_TYPES } from "../data/meals";
import { useHealth } from "../context/HealthContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";

const goalIcons = { lose: Flame, maintain: Scale, gain: TrendingUp };

export default function NutritionPlans() {
  const { t } = useLanguage();
  const { profile, setGoal } = useHealth();
  const { notify } = useToast();
  const [view, setView] = useState(
    GOALS.includes(profile.goal) ? profile.goal : "maintain",
  );
  const isMyGoal = profile.goal === view;

  const chooseGoal = () => {
    setGoal(view);
    notify(t("toast.goalSet", { goal: t(`goals.${view}`) }));
  };

  return (
    <>
      <PageHeader
        title={t("nutrition.title")}
        subtitle={t("nutrition.subtitle")}
      />

      <div
        className="grid gap-4 md:grid-cols-3"
        role="tablist"
        aria-label={t("common.goal")}
      >
        {GOALS.map((g) => {
          const Icon = goalIcons[g];
          const active = view === g;
          return (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setView(g)}
              className={`rounded-2xl border p-5 text-start transition duration-200 ${active ? "border-primary bg-primary text-white shadow-lift" : "border-slate-100 bg-white shadow-soft hover:border-primary/40"}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${active ? "bg-white/20" : "bg-mint text-primary"}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                {profile.goal === g && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${active ? "bg-white text-primary-dark" : "bg-mint text-primary-dark"}`}
                  >
                    {t("common.yourGoal")}
                  </span>
                )}
              </div>
              <h2 className="mt-4 text-lg font-semibold">{t(`goals.${g}`)}</h2>
              <p
                className={`mt-1 text-sm ${active ? "text-white/85" : "text-muted"}`}
              >
                {t(`nutrition.descriptions.${g}`)}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-mint p-5">
        <p className="max-w-2xl text-sm text-primary-dark">
          {t(`nutrition.guidance.${view}`)}
        </p>
        <Button
          onClick={chooseGoal}
          disabled={isMyGoal}
          icon={isMyGoal ? Check : undefined}
        >
          {isMyGoal ? t("nutrition.currentGoal") : t("nutrition.setGoal")}
        </Button>
      </div>

      <div className="mt-10 space-y-10">
        {MEAL_TYPES.map((type) => (
          <section key={type}>
            <h2 className="mb-4 text-xl font-semibold">
              {t(`nutrition.sections.${type}`)}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {MEAL_PLANS[view][type].map((meal) => (
                <MealCard key={meal.id} meal={meal} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10">
        <Disclaimer>{t("nutrition.disclaimer")}</Disclaimer>
      </div>
    </>
  );
}
