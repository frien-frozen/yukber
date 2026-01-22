import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Order } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import OrderRequest from "@/components/OrderRequest";
import MapComponent from "@/components/MapComponent";

export default function DriverDashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("home");
  const [isOnline, setIsOnline] = useState(true);
  const queryClient = useQueryClient();

  // Check if user is authenticated and is a driver
  useEffect(() => {
    if (!user) {
      navigate("/login");
      toast({
        title: "Xato",
        description: "Iltimos, avval tizimga kiring",
        variant: "destructive",
      });
    } else if (user.userType !== "driver") {
      navigate("/customer-dashboard");
      toast({
        title: "Xato",
        description: "Siz haydovchi emassiz",
        variant: "destructive",
      });
    }
  }, [user, navigate, toast]);

  // Update driver status (online/offline)
  const updateStatusMutation = useMutation({
    mutationFn: (status: boolean) => {
      return apiRequest("POST", "/api/driver/status", { online: status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/driver"] });
      toast({
        title: isOnline ? "Onlayn" : "Oflayn",
        description: isOnline 
          ? "Endi so'rovlarni qabul qila olasiz" 
          : "Endi so'rovlarni qabul qila olmaysiz",
      });
    },
  });

  const handleStatusToggle = () => {
    const newStatus = !isOnline;
    setIsOnline(newStatus);
    updateStatusMutation.mutate(newStatus);
  };

  // Fetch available orders
  const { data: availableOrders, isLoading: ordersLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders/available"],
    enabled: isOnline,
  });

  // Fetch active order if any
  const { data: activeOrder, isLoading: activeOrderLoading } = useQuery<Order | null>({
    queryKey: ["/api/orders/active"],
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
              <div className="flex items-center space-x-2">
                <span className={`relative inline-block h-4 w-4 rounded-full ${isOnline ? "bg-success-color" : "bg-gray-500"}`}></span>
                <span className="text-sm font-medium">{isOnline ? "Online" : "Offline"}</span>
              </div>
              <button className="bg-gray-light p-2 rounded-full relative">
                <i className="fas fa-bell text-gray-600"></i>
                <span className="absolute top-0 right-0 h-4 w-4 bg-primary-color rounded-full text-white text-xs flex items-center justify-center">
                  {2}
                </span>
              </button>
              <div className="h-8 w-8 bg-secondary-color rounded-full text-white flex items-center justify-center font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Driver Status Toggle */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-medium">{t("driver.changeStatus")}</h2>
              <p className="text-sm text-gray-600">{t("driver.statusInfo")}</p>
            </div>
            <Switch 
              checked={isOnline} 
              onCheckedChange={handleStatusToggle} 
              className="bg-gray-200 data-[state=checked]:bg-success-color"
            />
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="container mx-auto px-4 py-6">
        {/* Available Orders */}
        {activeTab === "home" && (
          <>
            {activeOrder ? (
              <div>
                <h2 className="text-2xl font-bold mb-4">{t("driver.activeOrder")}</h2>
                <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-warning">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="h-12 w-12 rounded-full bg-gray-light flex items-center justify-center">
                        <i className="fas fa-user text-gray-600 text-xl"></i>
                      </div>
                      <div>
                        <h3 className="font-semibold">{activeOrder.customerName}</h3>
                        <div className="flex items-center text-sm">
                          <i className="fas fa-phone text-primary-color text-xs mr-2"></i>
                          <span>{activeOrder.customerPhone}</span>
                        </div>
                      </div>
                    </div>
                    <button className="bg-primary-color text-white px-4 py-2 rounded-lg text-sm font-medium">
                      {t("driver.call")}
                    </button>
                  </div>
                  
                  <div className="flex mb-4">
                    <div className="mr-3 flex flex-col items-center">
                      <div className="h-6 w-6 rounded-full bg-success-color flex items-center justify-center text-white">
                        <i className="fas fa-check text-xs"></i>
                      </div>
                      <div className="h-10 border-l border-dashed border-gray-400"></div>
                      <div className="h-6 w-6 rounded-full bg-warning-color flex items-center justify-center text-white">
                        <i className="fas fa-truck text-xs"></i>
                      </div>
                      <div className="h-10 border-l border-dashed border-gray-400"></div>
                      <div className="h-6 w-6 rounded-full bg-gray-300 flex items-center justify-center text-white">
                        <i className="fas fa-flag-checkered text-xs"></i>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="mb-4">
                        <p className="text-sm text-gray-600">{t("driver.status.picked")}:</p>
                        <p className="font-medium">{activeOrder.pickupLocation}</p>
                        <p className="text-xs text-success mt-1">{t("driver.pickedUp")}: 14:30</p>
                      </div>
                      <div className="mb-4">
                        <p className="text-sm text-gray-600">{t("driver.status.onTheWay")}:</p>
                        <p className="font-medium">Samarqand yo'li, 28 km qoldi</p>
                        <p className="text-xs text-warning mt-1">{t("driver.expectedDelivery")}: 16:45</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">{t("driver.status.delivered")}:</p>
                        <p className="font-medium">{activeOrder.dropoffLocation}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <button className="py-2 bg-gray-light text-gray-600 rounded-lg text-sm font-medium">
                      <i className="fas fa-comment mr-1"></i> {t("driver.message")}
                    </button>
                    <button className="py-2 bg-warning-color text-white rounded-lg text-sm font-medium">
                      <i className="fas fa-exclamation-triangle mr-1"></i> {t("driver.problem")}
                    </button>
                    <button className="py-2 bg-success-color text-white rounded-lg text-sm font-medium">
                      <i className="fas fa-check mr-1"></i> {t("driver.complete")}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">{t("driver.newRequests")}</h2>
                
                {ordersLoading ? (
                  <div className="text-center py-8">
                    <i className="fas fa-spinner fa-spin text-primary-color text-2xl"></i>
                  </div>
                ) : availableOrders && availableOrders.length > 0 ? (
                  <div className="space-y-4">
                    {availableOrders.map((order) => (
                      <OrderRequest key={order.id} order={order} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                    <div className="text-4xl text-gray-300 mb-4">
                      <i className="fas fa-truck"></i>
                    </div>
                    <p className="text-gray-600">
                      Hozircha yangi so'rovlar yo'q. Iltimos, keyinroq qayta tekshiring.
                    </p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
        
        {activeTab === "navigation" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-2xl font-bold mb-4">{t("map.routeInfo")}</h2>
              
              {activeOrder ? (
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Navigate to your current delivery
                  </p>
                  <MapComponent 
                    userType="driver"
                    pickupLocation={{
                      lat: 40.1154,
                      lng: 67.8422,
                      address: activeOrder.pickupLocation
                    }}
                    deliveryLocation={{
                      lat: 40.1200,
                      lng: 67.8500,
                      address: activeOrder.dropoffLocation
                    }}
                    showRoute={true}
                    currentLocation={{ lat: 40.1170, lng: 67.8460 }}
                  />
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Current Order</h3>
                    <p className="text-sm text-gray-600 mb-1">
                      <strong>From:</strong> {activeOrder.pickupLocation}
                    </p>
                    <p className="text-sm text-gray-600 mb-1">
                      <strong>To:</strong> {activeOrder.dropoffLocation}
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Customer:</strong> {activeOrder.customerName}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl text-gray-300 mb-4">
                    <i className="fas fa-route"></i>
                  </div>
                  <p className="text-gray-600">
                    No active delivery to navigate to
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Accept an order to see navigation
                  </p>
                </div>
              )}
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
          className={`flex flex-col items-center ${activeTab === "requests" ? "text-primary-color" : "text-gray-600"}`}
          onClick={() => setActiveTab("requests")}
        >
          <i className="fas fa-list-alt text-xl"></i>
          <span className="text-xs mt-1">{t("tabs.requests")}</span>
        </button>
        <button 
          className={`flex flex-col items-center ${activeTab === "navigation" ? "text-primary-color" : "text-gray-600"}`}
          onClick={() => setActiveTab("navigation")}
        >
          <i className="fas fa-route text-xl"></i>
          <span className="text-xs mt-1">{t("map.routeInfo")}</span>
        </button>
        <button 
          className={`flex flex-col items-center ${activeTab === "history" ? "text-primary-color" : "text-gray-600"}`}
          onClick={() => setActiveTab("history")}
        >
          <i className="fas fa-history text-xl"></i>
          <span className="text-xs mt-1">{t("tabs.history")}</span>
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
