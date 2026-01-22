import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import CreateOrderForm from "@/components/CreateOrderForm";
import OrderCard from "@/components/OrderCard";
import MapComponent from "@/components/MapComponent";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Order } from "@shared/schema";
import { useLocation } from "wouter";

export default function CustomerDashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("home");
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [showMap, setShowMap] = useState(false);
  
  // Mock nearby trucks data - in production this would come from your API
  const nearbyTrucks = [
    { id: 1, lat: 40.1154, lng: 67.8422, driverName: "Botir Qodirov", isOnline: true },
    { id: 2, lat: 40.1200, lng: 67.8500, driverName: "Jasur Karimov", isOnline: true },
    { id: 3, lat: 40.1100, lng: 67.8400, driverName: "Sardor Aliyev", isOnline: false },
  ];

  // Check if user is authenticated
  useEffect(() => {
    if (!user) {
      navigate("/login");
      toast({
        title: "Xato",
        description: "Iltimos, avval tizimga kiring",
        variant: "destructive",
      });
    }
  }, [user, navigate, toast]);

  // Fetch previous orders
  const { data: orders, isLoading: ordersLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
  });

  if (!user) {
    return null;
  }

  return (
    <div className="bg-gray-light min-h-screen pb-20">
      {/* Dashboard Header */}
      <div className="bg-white shadow-md py-4">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-primary-color">{t("app.name")}</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Salom, {user.fullName || user.username}</span>
              <button className="bg-gray-light p-2 rounded-full">
                <i className="fas fa-bell text-gray-600"></i>
              </button>
              <div className="h-8 w-8 bg-primary-color rounded-full text-white flex items-center justify-center font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="container mx-auto px-4 py-6">
        {activeTab === "home" && (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">{t("customer.newOrder")}</h2>
              <CreateOrderForm />
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">{t("customer.previousOrders")}</h2>

              {ordersLoading ? (
                <div className="text-center py-8">
                  <i className="fas fa-spinner fa-spin text-primary-color text-2xl"></i>
                </div>
              ) : orders && orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                  <div className="text-4xl text-gray-300 mb-4">
                    <i className="fas fa-truck"></i>
                  </div>
                  <p className="text-gray-600">
                    Hali buyurtmalar yo'q. Yangi buyurtma yarating!
                  </p>
                </div>
              )}
            </div>
          </>
        )}
        
        {activeTab === "map" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-2xl font-bold mb-4">{t("map.nearbyTrucks")}</h2>
              <p className="text-gray-600 mb-4">
                {t("map.selectOnMap")}
              </p>
              <MapComponent 
                userType="customer"
                nearbyTrucks={nearbyTrucks}
                onLocationSelect={(location) => {
                  setSelectedLocation(location);
                  toast({
                    title: t("map.currentLocation"),
                    description: location.address,
                  });
                }}
              />
            </div>
            
            {/* Nearby Trucks List */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">{t("map.nearbyTrucks")}</h3>
              <div className="space-y-3">
                {nearbyTrucks.map((truck) => (
                  <div key={truck.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${truck.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                      <div>
                        <p className="font-medium">{truck.driverName}</p>
                        <p className="text-sm text-gray-600">
                          {truck.isOnline ? t("driver.online") : t("driver.offline")}
                        </p>
                      </div>
                    </div>
                    <button 
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        truck.isOnline 
                          ? 'bg-primary-color text-white hover:bg-primary-dark' 
                          : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      }`}
                      disabled={!truck.isOnline}
                    >
                      {t("customer.newOrder")}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-up border-t border-gray-200 flex justify-around py-3">
        <button 
          className={`flex flex-col items-center ${activeTab === "home" ? "text-primary-color" : "text-gray-600"}`}
          onClick={() => setActiveTab("home")}
        >
          <i className="fas fa-home text-xl"></i>
          <span className="text-xs mt-1">{t("tabs.home")}</span>
        </button>
        <button 
          className={`flex flex-col items-center ${activeTab === "map" ? "text-primary-color" : "text-gray-600"}`}
          onClick={() => setActiveTab("map")}
        >
          <i className="fas fa-map-marker-alt text-xl"></i>
          <span className="text-xs mt-1">{t("map.nearbyTrucks")}</span>
        </button>
        <button 
          className={`flex flex-col items-center ${activeTab === "orders" ? "text-primary-color" : "text-gray-600"}`}
          onClick={() => setActiveTab("orders")}
        >
          <i className="fas fa-truck text-xl"></i>
          <span className="text-xs mt-1">{t("tabs.orders")}</span>
        </button>
        <button 
          className={`flex flex-col items-center ${activeTab === "profile" ? "text-primary-color" : "text-gray-600"}`}
          onClick={() => setActiveTab("profile")}
        >
          <i className="fas fa-user text-xl"></i>
          <span className="text-xs mt-1">{t("tabs.profile")}</span>
        </button>
      </div>
    </div>
  );
}
