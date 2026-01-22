import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function CreateOrderForm() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [cargoDescription, setCargoDescription] = useState("");
  const [cargoSize, setCargoSize] = useState<"small" | "medium" | "large">("medium");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const createOrderMutation = useMutation({
    mutationFn: (orderData: any) => {
      return apiRequest("POST", "/api/orders", orderData);
    },
    onSuccess: () => {
      // Reset form
      setPickupLocation("");
      setDropoffLocation("");
      setCargoDescription("");
      setCargoSize("medium");
      setDate("");
      setTime("");
      
      // Invalidate orders query to refresh the list
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      
      toast({
        title: "Muvaffaqiyatli",
        description: "Buyurtma yaratildi",
      });
    },
    onError: (error) => {
      console.error("Order creation error:", error);
      toast({
        title: "Xato",
        description: "Buyurtma yaratilmadi",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!pickupLocation || !dropoffLocation || !cargoDescription || !date || !time) {
      toast({
        title: "Xato",
        description: "Iltimos, barcha maydonlarni to'ldiring",
        variant: "destructive",
      });
      return;
    }
    
    createOrderMutation.mutate({
      pickupLocation,
      dropoffLocation,
      cargoDescription,
      cargoSize,
      scheduledDate: `${date}T${time}:00`,
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <form onSubmit={handleSubmit}>
        {/* Pickup Location */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-medium mb-2">
            {t("customer.pickupLocation")}
          </label>
          <div className="flex">
            <div className="bg-gray-light rounded-l-lg p-3 flex items-center">
              <i className="fas fa-map-marker-alt text-primary-color"></i>
            </div>
            <Input
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="flex-1 px-4 py-3 rounded-r-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder={t("customer.placeholder.pickup")}
            />
          </div>
        </div>
        
        {/* Dropoff Location */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-medium mb-2">
            {t("customer.dropoffLocation")}
          </label>
          <div className="flex">
            <div className="bg-gray-light rounded-l-lg p-3 flex items-center">
              <i className="fas fa-flag-checkered text-primary-color"></i>
            </div>
            <Input
              value={dropoffLocation}
              onChange={(e) => setDropoffLocation(e.target.value)}
              className="flex-1 px-4 py-3 rounded-r-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder={t("customer.placeholder.dropoff")}
            />
          </div>
        </div>
        
        {/* Cargo Description */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-medium mb-2">
            {t("customer.cargoDescription")}
          </label>
          <Textarea
            value={cargoDescription}
            onChange={(e) => setCargoDescription(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
            rows={2}
            placeholder={t("customer.placeholder.description")}
          />
        </div>
        
        {/* Cargo Size */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-medium mb-2">
            {t("customer.cargoSize")}
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setCargoSize("small")}
              className={`py-2 border rounded-lg ${
                cargoSize === "small"
                  ? "border-primary-color bg-primary-color bg-opacity-10 text-primary-color font-medium"
                  : "border-gray-300 hover:border-primary-color"
              }`}
            >
              {t("customer.cargoSize.small")}
            </button>
            <button
              type="button"
              onClick={() => setCargoSize("medium")}
              className={`py-2 border rounded-lg ${
                cargoSize === "medium"
                  ? "border-primary-color bg-primary-color bg-opacity-10 text-primary-color font-medium"
                  : "border-gray-300 hover:border-primary-color"
              }`}
            >
              {t("customer.cargoSize.medium")}
            </button>
            <button
              type="button"
              onClick={() => setCargoSize("large")}
              className={`py-2 border rounded-lg ${
                cargoSize === "large"
                  ? "border-primary-color bg-primary-color bg-opacity-10 text-primary-color font-medium"
                  : "border-gray-300 hover:border-primary-color"
              }`}
            >
              {t("customer.cargoSize.large")}
            </button>
          </div>
        </div>
        
        {/* Date and Time */}
        <div className="mb-6 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              {t("customer.date")}
            </label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              {t("customer.time")}
            </label>
            <Input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
        
        <Button
          type="submit"
          className="w-full bg-primary-color text-white py-3 rounded-lg font-medium hover:bg-primary-dark transition-all"
          disabled={createOrderMutation.isPending}
        >
          {createOrderMutation.isPending ? "..." : t("customer.searchDrivers")}
        </Button>
      </form>
    </div>
  );
}
