import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"customer" | "driver">("customer");
  
  const { register, loading } = useAuth();
  const { t } = useLanguage();
  const [location, navigate] = useLocation();
  const { toast } = useToast();

  // Get user type from URL query params if available
  useEffect(() => {
    const params = new URLSearchParams(location.split("?")[1]);
    const typeParam = params.get("type");
    if (typeParam === "driver" || typeParam === "customer") {
      setUserType(typeParam);
    }
  }, [location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!fullName || !phone || !password) {
      toast({
        title: "Xato",
        description: "Iltimos, barcha maydonlarni to'ldiring",
        variant: "destructive",
      });
      return;
    }
    
    try {
      await register(phone, password, userType, fullName, phone);
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  return (
    <div className="bg-gray-light dark:bg-gray-900 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Card className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-dark dark:text-white">
                {t("auth.register")}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                {t("auth.registerWelcome")}
              </p>
            </div>

            {/* Role Selection */}
            <div className="flex mb-6">
              <button
                className={`flex-1 py-3 font-medium rounded-l-lg ${
                  userType === "customer"
                    ? "bg-primary-color text-white"
                    : "bg-gray-light dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                }`}
                onClick={() => setUserType("customer")}
                type="button"
              >
                {t("auth.customer")}
              </button>
              <button
                className={`flex-1 py-3 font-medium rounded-r-lg ${
                  userType === "driver"
                    ? "bg-primary-color text-white"
                    : "bg-gray-light dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                }`}
                onClick={() => setUserType("driver")}
                type="button"
              >
                {t("auth.driver")}
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <Label htmlFor="name" className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                  {t("auth.fullName")}
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder={t("auth.fullName.placeholder")}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div className="mb-4">
                <Label htmlFor="phone" className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                  {t("auth.phone")}
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder={t("auth.phone.placeholder")}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div className="mb-6">
                <Label htmlFor="password" className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                  {t("auth.password")}
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder={t("auth.password.placeholder")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              {userType === "driver" && (
                <div className="mb-6 p-4 bg-gray-light dark:bg-gray-700 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Haydovchi sifatida ro'yxatdan o'tganingizdan so'ng, mashinangiz haqida qo'shimcha ma'lumotlarni va haydovchilik guvohnomasini taqdim etishingiz kerak bo'ladi.
                  </p>
                </div>
              )}
              
              <Button
                className="w-full bg-primary-color text-white py-3 rounded-lg font-medium hover:bg-primary-dark transition-all"
                type="submit"
                disabled={loading}
              >
                {loading ? "..." : t("auth.register")}
              </Button>
            </form>
            
            <div className="mt-6 text-center text-sm">
              <p className="text-gray-600 dark:text-gray-300">
                {t("auth.haveAccount")} {" "}
                <Link href="/login">
                  <a className="text-primary-color dark:text-primary-light font-medium">
                    {t("auth.login")}
                  </a>
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
