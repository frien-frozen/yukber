import { useLanguage } from "@/contexts/LanguageContext";
import { Order } from "@shared/schema";

interface OrderCardProps {
  order: Order;
}

export default function OrderCard({ order }: OrderCardProps) {
  const { t } = useLanguage();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "completed":
        return "border-success";
      case "in_progress":
        return "border-primary";
      case "pending":
        return "border-warning";
      default:
        return "border-gray-300";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return t("customer.status.completed");
      case "in_progress":
        return t("customer.status.inProgress");
      default:
        return status;
    }
  };

  const getStatusBgClass = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-success-color";
      case "in_progress":
        return "bg-primary-color";
      case "pending":
        return "bg-warning-color";
      default:
        return "bg-gray-300";
    }
  };

  const getButtonLabel = (status: string) => {
    switch (status) {
      case "completed":
        return t("customer.details");
      case "in_progress":
        return t("customer.track");
      default:
        return t("customer.details");
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm p-4 border-l-4 ${getStatusClass(order.status)}`}>
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className={`text-xs ${getStatusBgClass(order.status)} bg-opacity-10 ${order.status === "completed" ? "text-success" : "text-primary"} px-2 py-0.5 rounded-full`}>
              {getStatusLabel(order.status)}
            </span>
            <span className="text-sm text-gray-600">{formatDate(order.createdAt)}</span>
          </div>
          <h3 className="font-medium">{order.pickupLocation} → {order.dropoffLocation}</h3>
          <p className="text-sm text-gray-600 mt-1">{order.cargoDescription}</p>
        </div>
        <div className="text-right">
          <p className="font-bold text-primary-color">{order.price.toLocaleString()} so'm</p>
          <button className="text-sm text-gray-600 mt-2 hover:text-primary-color">
            {getButtonLabel(order.status)}
          </button>
        </div>
      </div>
    </div>
  );
}
