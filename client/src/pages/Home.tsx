import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Truck, Users, Clock, Shield, Star, ArrowRight, CheckCircle, Phone, Mail, MapPin, Zap, Award, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const { t } = useLanguage();
  const { user, isDriver } = useAuth();

  const features = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: t("features.reliable"),
      description: t("features.reliableDesc")
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: t("features.fast"),
      description: t("features.fastDesc")
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: t("features.secure"),
      description: t("features.secureDesc")
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: t("features.network"),
      description: t("features.networkDesc")
    }
  ];

  const stats = [
    { number: "1000+", label: t("stats.drivers") },
    { number: "5000+", label: t("stats.deliveries") },
    { number: "98%", label: t("stats.satisfaction") },
    { number: "24/7", label: t("stats.support") }
  ];

  const steps = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: t("home.step1.title"),
      description: t("home.step1.desc")
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: t("home.step2.title"),
      description: t("home.step2.desc")
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: t("home.step3.title"),
      description: t("home.step3.desc")
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero-light dark:gradient-hero-dark min-h-screen flex items-center">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-white/20"></div>
          <div className="absolute top-40 right-20 w-24 h-24 rounded-full bg-white/10"></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 rounded-full bg-white/15"></div>
          <div className="absolute bottom-40 right-1/3 w-20 h-20 rounded-full bg-white/10"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-gray-900 dark:text-white slide-in lg:pl-12">
              <div className="inline-flex items-center bg-white/20 dark:bg-white/10 backdrop-blur-lg rounded-full px-4 py-2 mb-6">
                <Star className="w-4 h-4 text-yellow-400 mr-2 fill-yellow-400" />
                <span className="text-sm font-medium text-black dark:text-white">{t("hero.trusted")}</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                <span className="block">{t("app.name")}</span>
                <span className="text-primary-color block text-4xl md:text-5xl mt-2">
                  {t("app.tagline")}
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
                {t("app.subtitle")}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {user ? (
                  <Link href={isDriver ? "/driver-dashboard" : "/customer-dashboard"}>
                    <Button className="bg-white text-primary-color px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:bg-gray-light transition-all h-auto group shine-effect">
                      {isDriver ? t("tabs.requests") : t("customer.newOrder")}
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                ) : (
                  <Link href="/register?type=customer">
                    <Button className="bg-white dark:bg-gray-800 text-primary-color dark:text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:bg-gray-light dark:hover:bg-gray-700 transition-all h-auto group shine-effect">
                      {t("home.needTruck")}
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                )}
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="flex -space-x-2">
                  {[
                    { icon: <Truck className="w-5 h-5 text-white" />, bg: "from-blue-500 to-blue-600" },
                    { icon: <Users className="w-5 h-5 text-white" />, bg: "from-green-500 to-green-600" },
                    { icon: <Shield className="w-5 h-5 text-white" />, bg: "from-purple-500 to-purple-600" },
                    { icon: <Clock className="w-5 h-5 text-white" />, bg: "from-orange-500 to-orange-600" }
                  ].map((item, i) => (
                    <div key={i} className={`w-10 h-10 rounded-full bg-gradient-to-r ${item.bg} border-2 border-white flex items-center justify-center shadow-lg`}>
                      {item.icon}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center">
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm opacity-80">{t("hero.rating")}</p>
                </div>
              </div>
            </div>
            
            <div className="lg:flex justify-center items-center fade-in hidden lg:pr-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-color to-primary-light rounded-3xl blur-3xl opacity-30 transform rotate-6"></div>
                <div className="relative glass-effect rounded-3xl p-8 floating-card">
                  <svg viewBox="0 0 400 300" className="w-full h-auto max-w-md">
                    {/* Animated background circles */}
                    <circle cx="100" cy="80" r="40" fill="url(#gradient1)" opacity="0.1">
                      <animate attributeName="r" values="40;50;40" dur="3s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="300" cy="200" r="30" fill="url(#gradient2)" opacity="0.1">
                      <animate attributeName="r" values="30;40;30" dur="2s" repeatCount="indefinite"/>
                    </circle>
                    
                    {/* Define gradients */}
                    <defs>
                      <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B00"/>
                        <stop offset="100%" stopColor="#FF9D4D"/>
                      </linearGradient>
                      <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1A365D"/>
                        <stop offset="100%" stopColor="#2D5A87"/>
                      </linearGradient>
                      <linearGradient id="truckGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B00"/>
                        <stop offset="100%" stopColor="#FF9D4D"/>
                      </linearGradient>
                    </defs>
                    
                    {/* Main truck body with gradient */}
                    <rect x="80" y="120" width="200" height="80" rx="12" fill="url(#truckGradient)" stroke="#E55A2B" strokeWidth="2"/>
                    
                    {/* Truck cabin with gradient */}
                    <rect x="280" y="100" width="80" height="100" rx="12" fill="url(#truckGradient)" stroke="#E55A2B" strokeWidth="2"/>
                    
                    {/* Modern windows with gradient */}
                    <rect x="290" y="110" width="25" height="20" rx="6" fill="url(#gradient2)" opacity="0.8"/>
                    <rect x="325" y="110" width="25" height="20" rx="6" fill="url(#gradient2)" opacity="0.8"/>
                    
                    {/* Sleek front grille */}
                    <rect x="360" y="120" width="8" height="60" rx="4" fill="#E5E5E5"/>
                    <line x1="362" y1="130" x2="362" y2="170" stroke="#A0A0A0" strokeWidth="1"/>
                    <line x1="366" y1="130" x2="366" y2="170" stroke="#A0A0A0" strokeWidth="1"/>
                    
                    {/* Modern LED headlights */}
                    <circle cx="355" cy="135" r="8" fill="#FFF8DC" stroke="#E5E5E5" strokeWidth="2"/>
                    <circle cx="355" cy="165" r="8" fill="#FFF8DC" stroke="#E5E5E5" strokeWidth="2"/>
                    <circle cx="355" cy="135" r="4" fill="#87CEEB"/>
                    <circle cx="355" cy="165" r="4" fill="#87CEEB"/>
                    
                    {/* Premium wheels */}
                    <circle cx="120" cy="220" r="25" fill="#2C2C2C" stroke="#1A1A1A" strokeWidth="3"/>
                    <circle cx="120" cy="220" r="15" fill="#4A4A4A"/>
                    <circle cx="120" cy="220" r="8" fill="#FF6B00"/>
                    
                    <circle cx="240" cy="220" r="25" fill="#2C2C2C" stroke="#1A1A1A" strokeWidth="3"/>
                    <circle cx="240" cy="220" r="15" fill="#4A4A4A"/>
                    <circle cx="240" cy="220" r="8" fill="#FF6B00"/>
                    
                    <circle cx="320" cy="220" r="25" fill="#2C2C2C" stroke="#1A1A1A" strokeWidth="3"/>
                    <circle cx="320" cy="220" r="15" fill="#4A4A4A"/>
                    <circle cx="320" cy="220" r="8" fill="#FF6B00"/>
                    
                    {/* YUKBER branding */}
                    <rect x="90" y="140" width="180" height="40" rx="20" fill="rgba(255,255,255,0.9)" opacity="0.9"/>
                    <text x="180" y="165" textAnchor="middle" fontSize="16" fill="#1A365D" fontWeight="bold" fontFamily="Plus Jakarta Sans">YUKBER</text>
                    
                    {/* Motion lines for dynamic effect */}
                    <line x1="50" y1="160" x2="70" y2="160" stroke="#FF6B00" strokeWidth="3" opacity="0.6">
                      <animate attributeName="x1" values="50;30;50" dur="1.5s" repeatCount="indefinite"/>
                      <animate attributeName="x2" values="70;50;70" dur="1.5s" repeatCount="indefinite"/>
                    </line>
                    <line x1="50" y1="170" x2="65" y2="170" stroke="#FF9D4D" strokeWidth="2" opacity="0.4">
                      <animate attributeName="x1" values="50;35;50" dur="1.8s" repeatCount="indefinite"/>
                      <animate attributeName="x2" values="65;50;65" dur="1.8s" repeatCount="indefinite"/>
                    </line>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center slide-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-600 dark:text-gray-300 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t("sections.whyChoose")}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t("sections.whyChooseDesc")}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-lift bg-white dark:bg-gray-900 border-0 shadow-lg slide-in" style={{animationDelay: `${index * 0.1}s`}}>
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t("home.howItWorks")}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t("home.howItWorksDesc")}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center slide-in" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="relative mb-8">
                  <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center text-white mx-auto mb-4 pulse-glow">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Features Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {t("features.trustedBy")}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t("features.trustedDesc")}
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Zap className="w-12 h-12" />, name: "Express", desc: "Fast Delivery", color: "from-yellow-400 to-orange-500" },
              { icon: <Award className="w-12 h-12" />, name: "Premium", desc: "Top Rated", color: "from-purple-500 to-pink-600" },
              { icon: <Globe className="w-12 h-12" />, name: "Network", desc: "Wide Coverage", color: "from-blue-500 to-cyan-500" },
              { icon: <Shield className="w-12 h-12" />, name: "Secure", desc: "Protected", color: "from-green-500 to-emerald-600" }
            ].map((feature, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${feature.color} p-4 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">{feature.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {t("cta.title")}
            </h2>
            <p className="text-xl mb-8 opacity-90">
              {t("cta.subtitle")}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
              {!user && (
                <>
                  <Link href="/register?type=customer" className="flex-1">
                    <Button className="w-full bg-primary-color text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:bg-primary-dark transition-all h-auto group">
                      {t("home.needTruck")}
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link href="/register?type=driver" className="flex-1">
                    <Button className="w-full bg-secondary-color text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:bg-[#1A365D] transition-all h-auto group">
                      {t("home.haveTruck")}
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}