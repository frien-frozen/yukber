import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import profilePic from "@assets/profile pic2_1753278741778.png";

export default function About() {
  const { t } = useLanguage();

  const stats = [
    { number: "1000+", label: t('about.stats.drivers') },
    { number: "5000+", label: t('about.stats.deliveries') },
    { number: "98%", label: t('about.stats.satisfaction') },
    { number: "24/7", label: t('about.stats.support') }
  ];

  return (
    <div className="min-h-screen bg-gray-light dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary-color to-primary-color text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('about.title')}</h1>
            <p className="text-xl opacity-90 leading-relaxed">
              {t('about.description')}
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-primary-color dark:text-primary-light">{t('about.mission')}</h2>
                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6">
                  {t('about.missionText')}
                </p>
                <Link href="/register">
                  <Button className="bg-primary-color hover:bg-primary-dark">
                    Join YUKBER Today
                  </Button>
                </Link>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop" 
                  alt="Logistics and transportation" 
                  className="rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-light dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <h3 className="text-3xl font-bold text-primary-color dark:text-primary-light mb-2">{stat.number}</h3>
                <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-primary-color">{t('about.founder')}</h2>
            <p className="text-gray-900 dark:text-white max-w-2xl mx-auto">
              {t('about.description')}
            </p>
          </div>
          
          <div className="max-w-md mx-auto">
            <div className="text-center bg-gray-light dark:bg-gray-700 rounded-xl p-8">
              <img 
                src={profilePic}
                alt="Ismatulloh Bakhtiyorov"
                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-primary-color"
              />
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Ismatulloh Bakhtiyorov</h3>
              <p className="text-primary-color font-medium mb-4 text-lg">{t('about.founderTitle')}</p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {t('about.missionText')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-light dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{t('about.values')}</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <div className="text-primary-color text-4xl mb-4">
                🤝
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{t('about.values.trust')}</h3>
              <p className="text-gray-700 dark:text-gray-300">{t('about.values.trustDesc')}</p>
            </div>
            
            <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <div className="text-primary-color text-4xl mb-4">
                🚀
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{t('about.values.innovation')}</h3>
              <p className="text-gray-700 dark:text-gray-300">{t('about.values.innovationDesc')}</p>
            </div>
            
            <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <div className="text-primary-color text-4xl mb-4">
                👥
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{t('about.values.community')}</h3>
              <p className="text-gray-700 dark:text-gray-300">{t('about.values.communityDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-color text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">{t('about.careers')}</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            {t('about.careersText')}
          </p>
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
            View Open Positions
          </Button>
        </div>
      </section>
    </div>
  );
}