import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary-color text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-primary-color">{t("app.name")}</h2>
            <p className="text-gray-300">{t("app.tagline")} {t("app.subtitle")}</p>
          </div>

          <div>
            <h3 className="font-bold mb-4">{t("footer.contacts")}</h3>
            <ul className="space-y-2">
              <li><i className="fas fa-phone mr-2"></i> +998946887004</li>
              <li><i className="fas fa-envelope mr-2"></i> contact@yukber.com</li>
              <li><i className="fas fa-map-marker-alt mr-2"></i> Jizzax, Sharof Rashidov ko'chasi, 54</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">{t("footer.social")}</h3>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-primary-color transition-all">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="h-10 w-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-primary-color transition-all">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="h-10 w-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-primary-color transition-all">
                <i className="fab fa-telegram"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} YUKBER. {t("footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
}
