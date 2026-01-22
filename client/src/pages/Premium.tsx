import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

export default function Premium() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [isYearly, setIsYearly] = useState(false);

  const features = [
    {
      icon: "fas fa-star",
      title: t('premium.features.priority'),
      description: "Get your orders accepted faster by verified drivers",
      free: false,
      premium: true
    },
    {
      icon: "fas fa-map-marked-alt",
      title: t('premium.features.tracking'),
      description: "Real-time GPS tracking with ETA updates",
      free: "Basic",
      premium: "Advanced"
    },
    {
      icon: "fas fa-headset",
      title: t('premium.features.support'),
      description: "24/7 priority customer support",
      free: false,
      premium: true
    },
    {
      icon: "fas fa-shield-alt",
      title: t('premium.features.insurance'),
      description: "Up to 10,000,000 UZS cargo insurance",
      free: false,
      premium: true
    },
    {
      icon: "fas fa-percentage",
      title: "No Service Fees",
      description: "0% platform fees on all deliveries",
      free: "5% fee",
      premium: "0% fee"
    },
    {
      icon: "fas fa-chart-line",
      title: "Analytics Dashboard",
      description: "Detailed insights and delivery analytics",
      free: false,
      premium: true
    },
    {
      icon: "fas fa-robot",
      title: "AI Cargo Advisor",
      description: "Advanced AI that advises optimal cargo matching and route suggestions to drivers",
      free: false,
      premium: true
    }
  ];

  const pricingPlans = {
    monthly: {
      customer: 29000,
      driver: 49000
    },
    yearly: {
      customer: 290000,
      driver: 490000
    }
  };

  const currentPlan = isYearly ? pricingPlans.yearly : pricingPlans.monthly;
  const userType = user?.userType || 'customer';

  return (
    <div className="min-h-screen bg-gray-light py-6">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary-color mb-4">{t('premium.title')}</h1>
          <p className="text-xl text-gray-600 mb-6">{t('premium.subtitle')}</p>
          
          {/* Pricing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`font-medium ${!isYearly ? 'text-primary-color' : 'text-gray-600'}`}>
              {t('premium.monthly')}
            </span>
            <Switch checked={isYearly} onCheckedChange={setIsYearly} />
            <span className={`font-medium ${isYearly ? 'text-primary-color' : 'text-gray-600'}`}>
              {t('premium.yearly')} 
              <Badge className="ml-2 bg-green-100 text-green-800">Save 17%</Badge>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Free Plan */}
          <Card className="border-2">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Free Plan</CardTitle>
              <div className="text-3xl font-bold">0 UZS</div>
              <p className="text-gray-600">Basic freight services</p>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full mb-4" disabled>
                Current Plan
              </Button>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-500"></i>
                  <span>Basic order placement</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-500"></i>
                  <span>Standard driver matching</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-times text-red-500"></i>
                  <span>5% service fee applies</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-times text-red-500"></i>
                  <span>Basic support only</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Premium Plan */}
          <Card className="border-2 border-primary-color relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-primary-color text-white px-4 py-1">Most Popular</Badge>
            </div>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-primary-color">Premium Plan</CardTitle>
              <div className="text-3xl font-bold">
                {currentPlan[userType].toLocaleString()} UZS
                <span className="text-sm text-gray-600">/{isYearly ? 'year' : 'month'}</span>
              </div>
              <p className="text-gray-600">All features included</p>
            </CardHeader>
            <CardContent>
              <Button className="w-full mb-4 bg-primary-color hover:bg-primary-dark">
                {t('premium.upgrade')}
              </Button>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-500"></i>
                  <span>Everything in Free</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-500"></i>
                  <span>Priority booking</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-500"></i>
                  <span>0% service fees</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-500"></i>
                  <span>24/7 priority support</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-500"></i>
                  <span>Cargo insurance</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-500"></i>
                  <span>Advanced analytics</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-green-500"></i>
                  <span>AI cargo advisor</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Features Comparison */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-center">Feature Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center py-3 border-b border-gray-200 last:border-b-0">
                  <div className="flex items-center gap-3">
                    <div className="text-primary-color text-xl">
                      <i className={feature.icon}></i>
                    </div>
                    <div>
                      <h3 className="font-medium">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    {feature.free ? (
                      <span className="text-gray-600">{feature.free}</span>
                    ) : (
                      <i className="fas fa-times text-red-500"></i>
                    )}
                  </div>
                  
                  <div className="text-center">
                    {feature.premium === true ? (
                      <i className="fas fa-check text-green-500"></i>
                    ) : (
                      <span className="text-primary-color font-medium">{feature.premium}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Testimonials */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">What Our Premium Users Say</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-light rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 bg-primary-color rounded-full text-white flex items-center justify-center font-bold">
                    A
                  </div>
                  <div>
                    <h4 className="font-medium">Aziz Karimov</h4>
                    <p className="text-sm text-gray-600">Business Owner</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  "Premium membership saved me thousands in service fees. The priority support is incredible!"
                </p>
                <div className="flex text-yellow-400 mt-2">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
              </div>
              
              <div className="bg-gray-light rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 bg-primary-color rounded-full text-white flex items-center justify-center font-bold">
                    M
                  </div>
                  <div>
                    <h4 className="font-medium">Madina Umarova</h4>
                    <p className="text-sm text-gray-600">Logistics Manager</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  "The advanced tracking and insurance give me peace of mind for all our shipments."
                </p>
                <div className="flex text-yellow-400 mt-2">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}