import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

const LanguageToggle = () => {
  const { i18n } = useTranslation();
  const isSwahili = i18n.language === "sw";

  const toggle = () => {
    const newLang = isSwahili ? "en" : "sw";
    i18n.changeLanguage(newLang);
    localStorage.setItem("fc-dynamo-lang", newLang);
  };

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-display tracking-wide text-secondary-foreground/70 hover:text-primary transition-colors rounded-lg hover:bg-muted/10"
      aria-label={`Switch to ${isSwahili ? "English" : "Kiswahili"}`}
    >
      <Globe className="w-4 h-4" />
      <span className="hidden sm:inline">{isSwahili ? "EN" : "SW"}</span>
    </button>
  );
};

export default LanguageToggle;
