import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Sun, Moon } from "lucide-react";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
      title={t("theme.toggle")}
    >
      {theme === "light" ? (
        <Moon className="w-5 h-5 transition-transform duration-300 hover:rotate-12" />
      ) : (
        <Sun className="w-5 h-5 transition-transform duration-300 hover:rotate-12" />
      )}
      <span className="sr-only">{t("theme.toggle")}</span>
    </Button>
  );
}