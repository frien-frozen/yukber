import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";
import { Menu, X, User, LogOut, Home, Info, Settings } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [location] = useLocation();
  const { user, logout, isDriver } = useAuth();
  const { t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full glass-effect dark:bg-gray-900/80 dark:backdrop-blur-xl z-50 border-b border-white/20 dark:border-gray-700/50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center group">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
                  <span className="text-white font-bold text-lg">Y</span>
                </div>
                <h1 className="text-2xl font-bold text-gradient">
                  {t("app.name")}
                </h1>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <div className="flex items-center space-x-4">
                <ThemeSwitcher />
                <LanguageSwitcher />
              </div>
              
              {user ? (
                <div className="flex items-center space-x-6">
                  <Link href={isDriver ? "/driver-dashboard" : "/customer-dashboard"}>
                    <Button 
                      variant="ghost"
                      className={`text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition-all duration-300 ${
                        location.includes("dashboard") ? "text-primary-color bg-primary-color/10 dark:bg-primary-color/20" : ""
                      }`}
                    >
                      <Home className="w-4 h-4 mr-2" />
                      {t("nav.dashboard")}
                    </Button>
                  </Link>
                  
                  <Link href="/profile">
                    <Button 
                      variant="ghost"
                      className={`text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition-all duration-300 ${
                        location === "/profile" ? "text-primary-color bg-primary-color/10 dark:bg-primary-color/20" : ""
                      }`}
                    >
                      <User className="w-4 h-4 mr-2" />
                      {t("nav.profile")}
                    </Button>
                  </Link>
                  
                  <Button 
                    onClick={handleLogout}
                    variant="outline"
                    className="text-primary-color border-primary-color hover:bg-primary-color hover:text-white dark:text-primary-light dark:border-primary-light dark:hover:bg-primary-light dark:hover:text-white font-medium transition-all duration-300"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    {t("nav.logout")}
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-6">
                  <Link href="/about">
                    <Button variant="ghost" className="text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition-all duration-300">
                      <Info className="w-4 h-4 mr-2" />
                      {t("nav.about")}
                    </Button>
                  </Link>
                  
                  <Link href="/services">
                    <Button variant="ghost" className="text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition-all duration-300">
                      <Settings className="w-4 h-4 mr-2" />
                      {t("nav.services")}
                    </Button>
                  </Link>
                  
                  <Link href="/login">
                    <Button variant="ghost" className="text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition-all duration-300">
                      {t("nav.login")}
                    </Button>
                  </Link>
                  
                  <Link href="/register">
                    <Button className="gradient-primary text-white hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-medium px-6 py-2 rounded-xl">
                      {t("nav.register")}
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light transition-all duration-300 cursor-pointer p-4 rounded-lg hover:scale-110 active:scale-95"
              >
                <div className={`transition-transform duration-300 ${isMenuOpen ? 'rotate-90' : 'rotate-0'}`}>
                  {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden glass-effect border-t border-white/80 dark:border-gray-700/20 transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col space-y-4">
                <div className="flex items-center space-x-4 pb-4">
                  <ThemeSwitcher />
                  <LanguageSwitcher />
                </div>
                
                {user ? (
                  <>
                    <Link href={isDriver ? "/driver-dashboard" : "/customer-dashboard"}>
                      <Button 
                        variant="ghost"
                        className="w-full justify-start text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Home className="w-4 h-4 mr-2" />
                        {t("nav.dashboard")}
                      </Button>
                    </Link>
                    
                    <Link href="/profile">
                      <Button 
                        variant="ghost"
                        className="w-full justify-start text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <User className="w-4 h-4 mr-2" />
                        {t("nav.profile")}
                      </Button>
                    </Link>
                    
                    <Button 
                      onClick={handleLogout}
                      variant="outline"
                      className="w-full justify-start text-primary-color border-primary-color hover:bg-primary-color hover:text-white dark:text-primary-light dark:border-primary-light dark:hover:bg-primary-light dark:hover:text-white transition-all duration-300"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      {t("nav.logout")}
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/about">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Info className="w-4 h-4 mr-2" />
                        {t("nav.about")}
                      </Button>
                    </Link>
                    
                    <Link href="/services">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Settings className="w-4 h-4 mr-2" />
                        {t("nav.services")}
                      </Button>
                    </Link>
                    
                    <Link href="/login">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start text-gray-700 dark:text-gray-200 hover:text-primary-color dark:hover:text-primary-light hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {t("nav.login")}
                      </Button>
                    </Link>
                    
                    <Link href="/register">
                      <Button 
                        className="w-full gradient-primary text-white hover:shadow-lg transition-all duration-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {t("nav.register")}
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
        </div>
      </nav>
      
      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div className="h-20"></div>
    </>
  );
}