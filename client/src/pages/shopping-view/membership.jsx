import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const Membership = () => {
  const plans = [
    {
      name: "Basic",
      price: "₹500",
      description: "Perfect for beginners starting their aquatic journey",
      features: [
        "Early Access to Deals",
        "Special Offers",
        "24/7 Customer Support",
        "Member-only Events",
        "Monthly Newsletter"
      ],
      color: "bg-blue-50",
      accent: "blue"
    },
    {
      name: "Premium",
      price: "₹1,200",
      description: "Enhanced features for dedicated aquarium enthusiasts",
      features: [
        "All Basic Features",
        "Monthly Tank Maintenance",
        "Water Quality Testing",
        "Priority Customer Support",
        "Exclusive Workshop Access",
        "Seasonal Fish Guide",
        "Equipment Inspection"
      ],
      color: "bg-purple-50",
      accent: "purple",
      popular: true
    },
    {
      name: "Ultimate",
      price: "₹2,500",
      description: "Complete care for serious aquarium collectors",
      features: [
        "All Premium Features",
        "Weekly Tank Maintenance",
        "Custom Aquascape Design",
        "Emergency Support",
        "VIP Store Access",
        "Free Equipment Repairs",
        "Breeding Guide Access",
        "Personal Aquarium Consultant"
      ],
      color: "bg-teal-50",
      accent: "teal"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Membership Plan
          </h1>
          <p className="text-xl text-gray-600">
            Select the perfect plan for your aquatic journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative p-8 ${plan.color} border-2 transition-all duration-300 hover:shadow-xl hover:border-${plan.accent}-400`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-500">
                  Most Popular
                </Badge>
              )}

              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
                <div className="text-4xl font-bold mb-2">{plan.price}</div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <div className="space-y-4">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                className={`w-full mt-8 ${
                  plan.popular
                    ? "bg-purple-600 hover:bg-purple-700"
                    : plan.accent === "blue"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-teal-600 hover:bg-teal-700"
                }`}
              >
                Get Started
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Membership;
