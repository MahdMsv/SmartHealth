import {
  ArrowRight,
  Apple,
  Check,
  Droplets,
  Flame,
  Footprints,
  HeartPulse,
  Leaf,
  Moon,
  Scale,
  Sparkles,
  TrendingUp,
  Wind,
} from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ImageWithFallback from "../components/ImageWithFallback";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const HERO_IMG =
  "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=75";
const NUTRITION_IMG =
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=75";

const featureList = [
  { key: "bmi", to: "/bmi", icon: Scale },
  { key: "calories", to: "/calories", icon: Flame },
  { key: "nutrition", to: "/nutrition", icon: Apple },
  { key: "weight", to: "/weight", icon: TrendingUp },
];
const tipIcons = [Droplets, Moon, Footprints, Apple, Leaf, Wind];

export default function Home() {
  const { t, formatNumber } = useLanguage();
  const { user } = useAuth();
  const scrollToFeatures = () =>
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-mint/70 to-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-primary-dark shadow-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t("home.hero.badge")}
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              {t("home.hero.title")}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              {t("home.hero.text")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={user ? "/dashboard" : "/register"} size="lg">
                {t("home.hero.ctaPrimary")}
              </Button>
              <Button variant="secondary" size="lg" onClick={scrollToFeatures}>
                {t("home.hero.ctaSecondary")}
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <ImageWithFallback
                src={HERO_IMG}
                alt={t("home.hero.title")}
                className="aspect-[4/3] w-full"
              />
            </div>
            <div className="absolute -bottom-5 start-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-primary">
                <TrendingUp className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold">
                {t("home.hero.badge1")}
              </span>
            </div>
            <div className="absolute -top-4 end-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-primary">
                <Apple className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold">
                {t("home.hero.badge2")}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
      >
        <SectionHeading
          title={t("home.features.title")}
          subtitle={t("home.features.subtitle")}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featureList.map(({ key, to, icon: Icon }) => (
            <Link
              key={key}
              to={to}
              className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-soft transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">
                {t(`home.features.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm text-muted">
                {t(`home.features.${key}.text`)}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-dark">
                {t("common.openTool")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={t("home.how.title")}
            subtitle={t("home.how.subtitle")}
          />
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {t("home.how.steps").map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {formatNumber(i + 1)}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tips */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title={t("home.tips.title")}
          subtitle={t("home.tips.subtitle")}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t("home.tips.items").map((tip, i) => {
            const Icon = tipIcons[i];
            return (
              <div
                key={tip.title}
                className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-soft"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{tip.title}</h3>
                  <p className="mt-1 text-sm text-muted">{tip.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Nutrition intro */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-mint p-6 sm:p-10 lg:grid-cols-2">
          <ImageWithFallback
            src={NUTRITION_IMG}
            alt={t("home.nutrition.title")}
            className="aspect-[4/3] w-full rounded-2xl shadow-soft"
          />
          <div>
            <h2 className="text-3xl font-bold text-ink">
              {t("home.nutrition.title")}
            </h2>
            <p className="mt-3 text-muted">{t("home.nutrition.text")}</p>
            <ul className="mt-5 space-y-2.5">
              {t("home.nutrition.points").map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <Button to="/nutrition" className="mt-7">
              {t("home.nutrition.cta")}
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      {!user && (
        <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-primary-dark px-6 py-12 text-center text-white sm:px-10">
            <HeartPulse
              className="mx-auto h-9 w-9 opacity-90"
              aria-hidden="true"
            />
            <h2 className="mt-4 text-3xl font-bold">{t("home.cta.title")}</h2>
            <p className="mx-auto mt-2 max-w-xl text-white/80">
              {t("home.cta.text")}
            </p>
            <Link
              to="/register"
              className="mt-7 inline-flex rounded-xl bg-white px-7 py-3 font-semibold text-primary-dark transition-colors hover:bg-mint"
            >
              {t("nav.register")}
            </Link>
          </div>
        </section>
      )}
    </>
  );
}

function SectionHeading({ title, subtitle }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl font-bold text-ink">{title}</h2>
      <p className="mt-3 text-muted">{subtitle}</p>
    </div>
  );
}
