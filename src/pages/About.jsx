import { Check, TriangleAlert } from "lucide-react";
import Button from "../components/Button";
import HealthCard from "../components/HealthCard";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  const { user } = useAuth();
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-ink">{t("about.title")}</h1>
      <p className="mt-3 text-lg text-muted">{t("about.subtitle")}</p>

      <div className="mt-10 space-y-6">
        <HealthCard title={t("about.purpose.title")}>
          <p className="text-muted">{t("about.purpose.text")}</p>
        </HealthCard>

        <HealthCard title={t("about.features.title")}>
          <ul className="space-y-3">
            {t("about.features.items").map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint text-primary">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </HealthCard>

        <HealthCard title={t("about.approach.title")}>
          <p className="text-muted">{t("about.approach.text")}</p>
        </HealthCard>

        <HealthCard title={t("about.limitations.title")} icon={TriangleAlert}>
          <ul className="list-disc space-y-2 ps-5 text-sm text-muted marker:text-primary">
            {t("about.limitations.items").map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </HealthCard>
      </div>

      {!user && (
        <div className="mt-10">
          <Button to="/register" size="lg">
            {t("about.cta")}
          </Button>
        </div>
      )}
    </div>
  );
}
