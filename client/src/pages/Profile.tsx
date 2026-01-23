import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";

export default function Profile() {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();
  const [isEditing, setIsEditing] = useState(false);

  if (!user) {
    navigate("/login");
    return null;
  }

  const profileStats = [
    { label: t('profile.rating'), value: '4.8', icon: 'fas fa-star' },
    { label: t('profile.completedOrders'), value: '127', icon: 'fas fa-check-circle' },
    { label: 'Member Since', value: '2023', icon: 'fas fa-calendar' },
  ];

  return (
    <div className="min-h-screen bg-gray-light py-6">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="h-24 w-24 bg-primary-color rounded-full text-white flex items-center justify-center text-3xl font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-2xl font-bold">{user.fullName || user.username}</h1>
                <p className="text-gray-600">{user.userType === 'driver' ? t('auth.driver') : t('auth.customer')}</p>
                <p className="text-gray-600">{user.phone}</p>
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={() => setIsEditing(!isEditing)}
                  variant="outline"
                  className="border-primary-color text-primary-color"
                >
                  <i className="fas fa-edit mr-2"></i>
                  Edit Profile
                </Button>
                <Button onClick={logout} variant="outline">
                  <i className="fas fa-sign-out-alt mr-2"></i>
                  {t('nav.logout')}
                </Button>
              </div>
            </div>

            {/* Profile Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {profileStats.map((stat, index) => (
                <div key={index} className="bg-gray-light rounded-lg p-4 text-center">
                  <div className="text-primary-color text-2xl mb-2">
                    <i className={stat.icon}></i>
                  </div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Profile Tabs */}
        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="personal">{t('profile.personalInfo')}</TabsTrigger>
            <TabsTrigger value="payment">{t('profile.paymentMethods')}</TabsTrigger>
            <TabsTrigger value="settings">{t('profile.settings')}</TabsTrigger>
            <TabsTrigger value="support">{t('profile.support')}</TabsTrigger>
          </TabsList>

          {/* Personal Information */}
          <TabsContent value="personal">
            <Card>
              <CardHeader>
                <CardTitle>{t('profile.personalInfo')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">{t('auth.fullName')}</Label>
                    <Input 
                      id="fullName" 
                      value={user.fullName || ''} 
                      disabled={!isEditing}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">{t('auth.phone')}</Label>
                    <Input 
                      id="phone" 
                      value={user.phone || ''} 
                      disabled={!isEditing}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="userType">Account Type</Label>
                    <Input 
                      id="userType" 
                      value={user.userType} 
                      disabled
                      className="mt-1 capitalize"
                    />
                  </div>
                  <div>
                    <Label htmlFor="rating">{t('profile.rating')}</Label>
                    <Input 
                      id="rating" 
                      value={user.rating || '0'} 
                      disabled
                      className="mt-1"
                    />
                  </div>
                </div>
                {isEditing && (
                  <div className="flex gap-3 pt-4">
                    <Button className="bg-primary-color">Save Changes</Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payment Methods */}
          <TabsContent value="payment">
            <Card>
              <CardHeader>
                <CardTitle>{t('profile.paymentMethods')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-primary-color text-xl">
                        <i className="fas fa-credit-card"></i>
                      </div>
                      <div>
                        <p className="font-medium">**** **** **** 1234</p>
                        <p className="text-gray-600 text-sm">Expires 12/25</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Remove</Button>
                  </div>
                  
                  <div className="border rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-primary-color text-xl">
                        <i className="fas fa-money-bill-wave"></i>
                      </div>
                      <div>
                        <p className="font-medium">Cash Payment</p>
                        <p className="text-gray-600 text-sm">Pay on delivery</p>
                      </div>
                    </div>
                    <div className="text-green-500">
                      <i className="fas fa-check"></i>
                    </div>
                  </div>
                  
                  <Button className="bg-primary-color w-full">
                    <i className="fas fa-plus mr-2"></i>
                    {t('payment.addCard')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>{t('profile.settings')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Notifications</h3>
                    <p className="text-gray-600 text-sm">Receive order updates and promotions</p>
                  </div>
                  <Button variant="outline" size="sm">Configure</Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Language</h3>
                    <p className="text-gray-600 text-sm">Choose your preferred language</p>
                  </div>
                  <Button variant="outline" size="sm">Change</Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Privacy</h3>
                    <p className="text-gray-600 text-sm">Manage your privacy settings</p>
                  </div>
                  <Button variant="outline" size="sm">Manage</Button>
                </div>
                
                <div className="border-t pt-6">
                  <h3 className="font-medium text-red-600 mb-4">Danger Zone</h3>
                  <Button variant="destructive">Delete Account</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support */}
          <TabsContent value="support">
            <Card>
              <CardHeader>
                <CardTitle>{t('profile.support')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-24 flex flex-col">
                    <i className="fas fa-question-circle text-2xl text-primary-color mb-2"></i>
                    {t('support.faq')}
                  </Button>
                  
                  <Button variant="outline" className="h-24 flex flex-col">
                    <i className="fas fa-comments text-2xl text-primary-color mb-2"></i>
                    {t('support.chat')}
                  </Button>
                  
                  <Button variant="outline" className="h-24 flex flex-col">
                    <i className="fas fa-envelope text-2xl text-primary-color mb-2"></i>
                    {t('support.email')}
                  </Button>
                  
                  <Button variant="outline" className="h-24 flex flex-col">
                    <i className="fas fa-phone text-2xl text-primary-color mb-2"></i>
                    {t('support.phone')}
                  </Button>
                </div>
                
                <div className="bg-gray-light rounded-lg p-4 mt-6">
                  <h3 className="font-medium mb-2">Contact Information</h3>
                  <p className="text-gray-600 text-sm">Email: contact@yukber.com</p>
                  <p className="text-gray-600 text-sm">Phone: +998944101777</p>
                  <p className="text-gray-600 text-sm">Hours: 24/7 Support</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}