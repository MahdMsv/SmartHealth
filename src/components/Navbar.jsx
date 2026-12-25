import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";
import LanguageSwitcher from "./LanguageSwitcher";
import { privateNav } from "./navItems";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";

const desktopLink = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? "text-primary-dark" : "text-muted hover:text-ink"}`;
const mobileLink = ({ isActive }) =>
  `block rounded-xl px-4 py-3 text-sm font-medium ${isActive ? "bg-mint text-primary-dark" : "text-ink hover:bg-mint"}`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const { notify } = useToast();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [location.pathname]); // close mobile menu on navigation

  const handleLogout = () => {
    logout();
    notify(t("toast.loggedOut"));
    navigate("/");
  };

  const publicLinks = [
    { to: "/", labelKey: "nav.home", end: true },
    { to: "/about", labelKey: "nav.about" },
  ];
  if (user) publicLinks.push({ to: "/dashboard", labelKey: "nav.dashboard" });

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label={t("nav.main")}
        >
          {publicLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={desktopLink}>
              {t(l.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          {user ? (
            <>
              <NavLink
                to="/profile"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-sm font-bold text-primary-dark"
                aria-label={t("nav.profile")}
                title={user.name}
              >
                {user.name.trim().charAt(0).toUpperCase()}
              </NavLink>
              <Button
                variant="ghost"
                size="sm"
                icon={LogOut}
                onClick={handleLogout}
              >
                {t("nav.logout")}
              </Button>
            </>
          ) : (
            <>
              <Button to="/login" variant="ghost" size="sm">
                {t("nav.login")}
              </Button>
              <Button to="/register" size="sm">
                {t("nav.register")}
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-ink hover:bg-mint md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 pb-5 pt-3 md:hidden">
          <nav className="space-y-1" aria-label={t("nav.main")}>
            {(user
              ? [
                  { to: "/", labelKey: "nav.home", end: true },
                  { to: "/about", labelKey: "nav.about" },
                  ...privateNav,
                ]
              : publicLinks
            ).map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={mobileLink}>
                {t(l.labelKey)}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
            <LanguageSwitcher />
            {user ? (
              <Button
                variant="secondary"
                size="sm"
                icon={LogOut}
                onClick={handleLogout}
              >
                {t("nav.logout")}
              </Button>
            ) : (
              <>
                <Button to="/login" variant="secondary" size="sm">
                  {t("nav.login")}
                </Button>
                <Button to="/register" size="sm">
                  {t("nav.register")}
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
