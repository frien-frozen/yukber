import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading } = useAuth();
  const { t } = useLanguage();
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      toast({
        title: "Xato",
        description: "Iltimos, barcha maydonlarni to'ldiring",
        variant: "destructive",
      });
      return;
    }
    
    try {
      await login(username, password);
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div className="bg-gray-light dark:bg-gray-900 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Card className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-dark dark:text-white">
                {t("nav.login")}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                {t("auth.loginWelcome")}
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="login-phone" className="block text-gray-dark dark:text-white text-sm font-medium mb-2">
                  {t("auth.phone")}
                </Label>
                <Input 
                  id="login-phone" 
                  type="tel" 
                  placeholder={t("auth.phone.placeholder")}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-dark dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-primary-color"
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label htmlFor="login-password" className="block text-gray-dark dark:text-white text-sm font-medium">
                    {t("auth.password")}
                  </Label>
                  <a href="#" className="text-sm text-primary-color hover:text-primary-dark transition-colors">
                    {t("auth.forgotPassword")}
                  </a>
                </div>
                <Input 
                  id="login-password" 
                  type="password" 
                  placeholder={t("auth.password.placeholder")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-dark dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-primary-color"
                />
              </div>
              
              <Button 
                className="w-full bg-primary-color hover:bg-primary-dark text-white py-3 rounded-lg font-medium transition-colors"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    {t("auth.loggingIn")}
                  </div>
                ) : (
                  t("auth.login")
                )}
              </Button>
            </form>
            
            <div className="mt-8 text-center">
              <p className="text-gray-600 dark:text-gray-300">
                {t("auth.noAccount")} {" "}
                <Link href="/register">
                  <span className="text-primary-color font-semibold hover:text-primary-dark transition-colors cursor-pointer">
                    {t("auth.register")}
                  </span>
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
