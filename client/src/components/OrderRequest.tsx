import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Order } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface OrderRequestProps {
  order: Order;
}

export default function OrderRequest({ order }: OrderRequestProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = useState(false);

  const respondToOrderMutation = useMutation({
    mutationFn: (response: { orderId: number; accept: boolean }) => {
      return apiRequest("POST", "/api/orders/respond", response);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders/available"] });
      if (variables.accept) {
        queryClient.invalidateQueries({ queryKey: ["/api/orders/active"] });
        toast({
          title: "Muvaffaqiyatli",
          description: "Buyurtma qabul qilindi",
        });
      } else {
        toast({
          title: "Ma'lumot",
          description: "Buyurtma rad etildi",
        });
      }
      setIsProcessing(false);
    },
    onError: () => {
      toast({
        title: "Xato",
        description: "Amal bajarilmadi",
        variant: "destructive",
      });
      setIsProcessing(false);
    },
  });

  const handleAccept = () => {
    setIsProcessing(true);
    respondToOrderMutation.mutate({ orderId: order.id, accept: true });
  };

  const handleReject = () => {
    setIsProcessing(true);
    respondToOrderMutation.mutate({ orderId: order.id, accept: false });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      <div className="flex justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="h-10 w-10 rounded-full bg-gray-light flex items-center justify-center">
            <i className="fas fa-user text-gray-600"></i>
          </div>
          <div>
            <h3 className="font-medium">{order.customerName}</h3>
            <div className="flex items-center text-sm text-gray-600">
              <i className="fas fa-star text-warning-color text-xs mr-1"></i>
              <span>4.8</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="font-bold text-primary-color">{order.price.toLocaleString()} so'm</p>
          <p className="text-sm text-gray-600">~{order.distance} km</p>
        </div>
      </div>
      
      <div className="flex mb-4">
        <div className="mr-3 flex flex-col items-center">
          <div className="h-6 w-6 rounded-full bg-primary-color flex items-center justify-center text-white">
            <i className="fas fa-circle text-xs"></i>
          </div>
          <div className="h-10 border-l border-dashed border-gray-400"></div>
          <div className="h-6 w-6 rounded-full bg-success-color flex items-center justify-center text-white">
            <i className="fas fa-flag-checkered text-xs"></i>
          </div>
        </div>
        <div className="flex-1">
          <div className="mb-4">
            <p className="text-sm text-gray-600">Olib ketish:</p>
            <p className="font-medium">{order.pickupLocation}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Yetkazish:</p>
            <p className="font-medium">{order.dropoffLocation}</p>
          </div>
        </div>
      </div>
      
      <div className="mb-4 p-3 bg-gray-light rounded-lg">
        <p className="text-sm font-medium">Yuk tavsifi:</p>
        <p className="text-sm">{order.cargoDescription}</p>
      </div>
      
      <div className="flex space-x-3">
        <button 
          onClick={handleReject}
          disabled={isProcessing}
          className="flex-1 py-3 bg-gray-light text-gray-600 font-medium rounded-lg hover:bg-gray-medium transition-all disabled:opacity-50"
        >
          {t("driver.reject")}
        </button>
        <button 
          onClick={handleAccept}
          disabled={isProcessing}
          className="flex-1 py-3 bg-primary-color text-white font-medium rounded-lg hover:bg-primary-dark transition-all disabled:opacity-50"
        >
          {t("driver.accept")}
        </button>
      </div>
    </div>
  );
}
