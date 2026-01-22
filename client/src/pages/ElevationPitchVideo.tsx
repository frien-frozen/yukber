import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function ElevationPitchVideo() {
  const { t } = useLanguage();

  // YUKBER YouTube video ID
  const videoId = "CFZcAURVWuM";

  return (
    <div className="bg-gray-light min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/elevationpitch">
            <Button variant="outline" className="border-gray-400 text-gray-600 hover:bg-gray-100">
              <i className="fas fa-arrow-left mr-2"></i>
              {t("common.back")}
            </Button>
          </Link>
        </div>

        {/* Video Section */}
        <section className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-dark mb-4">
              {t("pitch.video.title")}
            </h1>
            <p className="text-lg text-gray-600">
              {t("pitch.video.subtitle")}
            </p>
          </div>
          
          {/* YouTube Video Embed */}
          <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
              title="YUKBER Elevation Pitch Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          
          {/* Video Description */}
          <div className="mt-8 text-center">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {t("pitch.video.description")}
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="bg-primary-color hover:bg-orange-600 text-white px-8 py-3 text-lg font-semibold rounded-lg">
                  {t("pitch.cta.join")}
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="border-primary-color text-primary-color hover:bg-primary-color hover:text-white px-8 py-3 text-lg font-semibold rounded-lg">
                  {t("pitch.cta.signin")}
                </Button>
              </Link>
              <Link href="/elevationpitch">
                <Button variant="outline" size="lg" className="border-gray-400 text-gray-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded-lg">
                  {t("pitch.video.readMore")}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="bg-white rounded-xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-dark mb-4 text-center">
            {t("pitch.video.learnMore")}
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl text-primary-color mb-3">🚛</div>
              <h3 className="font-semibold text-gray-dark mb-2">{t("pitch.video.feature1.title")}</h3>
              <p className="text-gray-600">{t("pitch.video.feature1.desc")}</p>
            </div>
            <div>
              <div className="text-3xl text-primary-color mb-3">📱</div>
              <h3 className="font-semibold text-gray-dark mb-2">{t("pitch.video.feature2.title")}</h3>
              <p className="text-gray-600">{t("pitch.video.feature2.desc")}</p>
            </div>
            <div>
              <div className="text-3xl text-primary-color mb-3">🌍</div>
              <h3 className="font-semibold text-gray-dark mb-2">{t("pitch.video.feature3.title")}</h3>
              <p className="text-gray-600">{t("pitch.video.feature3.desc")}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}