import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";
import { User } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string, userType: string, fullName: string, phone: string) => Promise<void>;
  logout: () => Promise<void>;
  isDriver: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDriver, setIsDriver] = useState(false);
  const { toast } = useToast();
  const [, navigate] = useLocation();

  // Check if user is already logged in
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await fetch("/api/auth/me", {
          credentials: "include",
        });
        
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
          setIsDriver(userData.userType === "driver");
        }
      } catch (error) {
        console.error("Failed to check auth status:", error);
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (username: string, password: string) => {
    try {
      setLoading(true);
      const response = await apiRequest("POST", "/api/auth/login", { username, password });
      
      if (!response.ok) {
        throw new Error("Login failed");
      }
      
      const userData = await response.json();
      
      setUser(userData);
      setIsDriver(userData.userType === "driver");
      
      // Verify session is working before navigation
      const verifySession = async () => {
        try {
          const verifyResponse = await fetch("/api/auth/me", {
            credentials: "include",
          });
          
          if (verifyResponse.ok) {
            // Session is working, safe to navigate
            if (userData.userType === "driver") {
              navigate("/driver-dashboard");
            } else {
              navigate("/customer-dashboard");
            }
          } else {
            // Session not working, wait a bit and try again
            setTimeout(() => {
              if (userData.userType === "driver") {
                navigate("/driver-dashboard");
              } else {
                navigate("/customer-dashboard");
              }
            }, 200);
          }
        } catch (error) {
          // Fallback to immediate navigation
          if (userData.userType === "driver") {
            navigate("/driver-dashboard");
          } else {
            navigate("/customer-dashboard");
          }
        }
      };
      
      verifySession();
      
      toast({
        title: "Muvaffaqiyatli",
        description: "Tizimga kirdingiz",
      });
    } catch (error: any) {
      console.error("Login failed:", error);
      let errorMessage = "Login yoki parol noto'g'ri";
      
      // Try to extract error message from response
      if (error.message && error.message.includes(":")) {
        const parts = error.message.split(":");
        if (parts.length > 1) {
          try {
            const errorResponse = JSON.parse(parts[1].trim());
            if (errorResponse.message) {
              errorMessage = errorResponse.message;
            }
          } catch {
            // Fallback to default message
          }
        }
      }
      
      toast({
        title: "Xato",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (
    username: string, 
    password: string, 
    userType: string, 
    fullName: string, 
    phone: string
  ) => {
    try {
      setLoading(true);
      const response = await apiRequest("POST", "/api/auth/register", {
        username,
        password,
        userType,
        fullName,
        phone,
      });
      
      const userData = await response.json();
      setUser(userData);
      setIsDriver(userData.userType === "driver");
      
      if (userData.userType === "driver") {
        navigate("/driver-dashboard");
      } else {
        navigate("/customer-dashboard");
      }
      
      toast({
        title: "Muvaffaqiyatli",
        description: "Ro'yxatdan o'tdingiz",
      });
    } catch (error) {
      console.error("Registration failed:", error);
      toast({
        title: "Xato",
        description: "Ro'yxatdan o'tib bo'lmadi",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await apiRequest("POST", "/api/auth/logout", {});
      setUser(null);
      navigate("/");
      toast({
        title: "Muvaffaqiyatli",
        description: "Tizimdan chiqdingiz",
      });
    } catch (error) {
      console.error("Logout failed:", error);
      toast({
        title: "Xato",
        description: "Tizimdan chiqib bo'lmadi",
        variant: "destructive",
      });
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isDriver }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
