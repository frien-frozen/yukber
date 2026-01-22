import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function ElevationPitch() {
  const { t } = useLanguage();

  return (
    <div className="bg-gray-light min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Main Pitch Section */}
        <section className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="text-center mb-8">
            <div className="text-4xl mb-4">🚛</div>
            <h1 className="text-4xl font-bold text-gray-dark mb-4">
              {t("pitch.title1")}
            </h1>
          </div>
          
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              {t("pitch.subtitle1")}
              <br />
              <strong className="text-primary-color">{t("pitch.subtitle1.solution")}</strong>
            </p>
            
            <p>
              {t("pitch.description1")}
            </p>
            
            <p>
              {t("pitch.description2")}
            </p>
            
            <p>
              {t("pitch.description3")}
            </p>
            
            <div className="text-center py-6">
              <p className="text-xl font-semibold text-gray-dark">
                {t("pitch.closing1")}
                <br />
                {t("pitch.closing1.continuation")}
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-2xl font-bold text-primary-color">
                {t("pitch.tagline1")}
              </p>
            </div>
          </div>
        </section>

        {/* Secondary Pitch Section */}
        <section className="bg-white rounded-xl shadow-sm p-8">
          <div className="text-center mb-8">
            <div className="text-4xl mb-4">🌍</div>
            <h2 className="text-3xl font-bold text-gray-dark mb-4">
              {t("pitch.title2")}
            </h2>
          </div>
          
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              {t("pitch.description4")}
            </p>
            
            <p>
              <strong className="text-primary-color">{t("pitch.description4.solution")}</strong>
            </p>
            
            <p>
              {t("pitch.description5")}
            </p>
            
            <p>
              {t("pitch.description6")}
            </p>
            
            <div className="text-center py-6">
              <p className="text-xl font-semibold text-gray-dark">
                {t("pitch.closing2")}
                <br />
                {t("pitch.closing2.continuation")}
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-2xl font-bold text-primary-color">
                {t("pitch.tagline2")}
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="space-y-4">
            <Link href="/elevationpitch/video">
              <Button size="lg" className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 text-lg font-semibold rounded-lg mr-4">
                <i className="fas fa-play mr-2"></i>
                {t("pitch.cta.watchVideo")}
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" className="bg-primary-color hover:bg-orange-600 text-white px-8 py-3 text-lg font-semibold rounded-lg mr-4">
                {t("pitch.cta.join")}
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="border-primary-color text-primary-color hover:bg-primary-color hover:text-white px-8 py-3 text-lg font-semibold rounded-lg">
                {t("pitch.cta.signin")}
              </Button>
            </Link>
          </div>
          <p className="text-gray-600 mt-4">
            {t("pitch.cta.ready")}
          </p>
        </div>
      </div>
    </div>
  );
}