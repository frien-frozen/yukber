import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      id: 'localDelivery',
      icon: 'fas fa-truck',
      title: t('services.localDelivery'),
      description: 'Quick delivery within city limits',
      price: '5,000 - 50,000 UZS'
    },
    {
      id: 'longDistance',
      icon: 'fas fa-road',
      title: t('services.longDistance'),
      description: 'Inter-city and regional deliveries',
      price: '50,000 - 500,000 UZS'
    },
    {
      id: 'express',
      icon: 'fas fa-bolt',
      title: t('services.express'),
      description: 'Same-day delivery service',
      price: '20,000 - 100,000 UZS'
    },
    {
      id: 'bulkCargo',
      icon: 'fas fa-boxes',
      title: t('services.bulkCargo'),
      description: 'Large volume cargo transport',
      price: '100,000+ UZS'
    },
    {
      id: 'specialCargo',
      icon: 'fas fa-shield-alt',
      title: t('services.specialCargo'),
      description: 'Fragile and valuable items',
      price: '30,000 - 200,000 UZS'
    },
    {
      id: 'warehousing',
      icon: 'fas fa-warehouse',
      title: t('services.warehousing'),
      description: 'Storage and distribution services',
      price: '10,000/day'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-light dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary-color to-primary-color text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">{t('services.title')}</h1>
          <p className="text-xl opacity-90">
            Professional freight services across Uzbekistan
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="text-primary-color dark:text-primary-light text-4xl mb-4">
                  <i className={service.icon}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary-color font-bold">{service.price}</span>
                  <Link href="/register?type=customer">
                    <Button className="bg-primary-color hover:bg-primary-dark">
                      Order Now
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust YUKBER for their freight needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register?type=customer">
              <Button className="bg-primary-color hover:bg-primary-dark px-8 py-3">
                {t('home.needTruck')}
              </Button>
            </Link>
            <Link href="/register?type=driver">
              <Button variant="outline" className="border-primary-color text-primary-color hover:bg-primary-color hover:text-white px-8 py-3">
                {t('home.haveTruck')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}