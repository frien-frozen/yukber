import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function Payment() {
  const { t } = useLanguage();
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: ""
  });

  const handleCardChange = (field: string, value: string) => {
    setCardDetails(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-light py-6">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-center">{t('payment.title')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Payment Method Selection */}
            <div>
              <Label className="text-base font-medium mb-4 block">Select Payment Method</Label>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                <div className="flex items-center space-x-3 p-4 border rounded-lg">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                    <i className="fas fa-credit-card text-primary-color text-xl"></i>
                    <div>
                      <p className="font-medium">{t('payment.card')}</p>
                      <p className="text-gray-600 text-sm">Visa, Mastercard, UzCard</p>
                    </div>
                  </Label>
                </div>
                
                <div className="flex items-center space-x-3 p-4 border rounded-lg">
                  <RadioGroupItem value="cash" id="cash" />
                  <Label htmlFor="cash" className="flex items-center gap-3 cursor-pointer flex-1">
                    <i className="fas fa-money-bill-wave text-primary-color text-xl"></i>
                    <div>
                      <p className="font-medium">{t('payment.cash')}</p>
                      <p className="text-gray-600 text-sm">Pay on delivery</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Card Details Form */}
            {paymentMethod === "card" && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cardNumber">{t('payment.cardNumber')}</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={cardDetails.number}
                    onChange={(e) => handleCardChange("number", e.target.value)}
                    className="mt-1"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">{t('payment.expiryDate')}</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      value={cardDetails.expiry}
                      onChange={(e) => handleCardChange("expiry", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">{t('payment.cvv')}</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={cardDetails.cvv}
                      onChange={(e) => handleCardChange("cvv", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input
                    id="cardName"
                    placeholder="John Doe"
                    value={cardDetails.name}
                    onChange={(e) => handleCardChange("name", e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            )}

            {/* Order Summary */}
            <div className="bg-gray-light rounded-lg p-4">
              <h3 className="font-medium mb-3">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Delivery Service</span>
                  <span>50,000 UZS</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Fee</span>
                  <span>5,000 UZS</span>
                </div>
                <div className="flex justify-between text-primary-color">
                  <span>Discount (Premium)</span>
                  <span>-5,000 UZS</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>50,000 UZS</span>
                </div>
              </div>
            </div>

            {/* Security Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <i className="fas fa-shield-alt text-blue-600 mt-1"></i>
                <div className="text-sm">
                  <p className="font-medium text-blue-900">Secure Payment</p>
                  <p className="text-blue-700">Your payment information is encrypted and secure. We never store your card details.</p>
                </div>
              </div>
            </div>

            {/* Payment Button */}
            <Button className="w-full bg-primary-color hover:bg-primary-dark py-3 text-lg">
              {paymentMethod === "cash" ? "Confirm Order" : t('payment.processing')}
            </Button>

            {/* Terms */}
            <p className="text-center text-sm text-gray-600">
              By proceeding, you agree to our{" "}
              <span className="text-primary-color cursor-pointer">{t('legal.terms')}</span>
              {" "}{t('legal.and')}{" "}
              <span className="text-primary-color cursor-pointer">{t('legal.privacy')}</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}