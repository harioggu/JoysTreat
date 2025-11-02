import { motion } from "framer-motion";
import { Check, Star, Zap } from "lucide-react";
import { useToast } from "../components/Toast";

const Plans = () => {
  const { toast } = useToast();

  const handleWhatsApp = (planName, price) => {
    const message = encodeURIComponent(
      `Hello! I'd like to subscribe to the ${planName} plan (₹${price}/week).`
    );
    const url = `https://wa.me/9704053533?text=${message}`;
    const newWindow = window.open(url, "_blank", "noopener,noreferrer");
    if (newWindow) newWindow.opener = null;
    toast.success(`Opening ${planName}...`);
  };

  const plans = [
    {
      name: "Silver Plan",
      price: 249,
      description: "9-Compartment Fruit Box delivered daily",
      features: ["Fresh Fruits Only", "Daily Delivery", "Campus Pickup"],
      icon: "🥗",
      gradient: "from-blue-400 to-cyan-400",
      bg: "from-blue-500/20 to-cyan-500/20",
      foodImage: "🥗🍎🥝",
    },
    {
      name: "Gold Plan",
      price: 299,
      description: "Fruit Box + boiled eggs combo",
      features: [
        "Fresh Fruits",
        "Boiled Egg",
        "Daily Delivery",
        "Premium Fruits",
      ],
      icon: "🥚",
      gradient: "from-yellow-400 to-orange-400",
      bg: "from-yellow-500/20 to-orange-500/20",
      foodImage: "🥗🥚",
      popular: true,
    },
    {
      name: "Premium Plan",
      price: 369,
      description: "Complete Fruit Box meal package",
      features: [
        "Fresh Fruits",
        "Perfect Boiled Eggs",
        "Sprouts",
        "⭐ Ragi Java (Special)",
        "Daily Delivery",
        "Priority Support",
      ],
      icon: "☕",
      gradient: "from-purple-400 to-pink-400",
      bg: "from-purple-500/20 to-pink-500/20",
      foodImage: "🥗🥚☕",
    },
  ];

  return (
    <div className="pt-20 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Special Offer Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-dancing font-bold text-golden mb-4">
            Special Offer
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-2">
            JOYS TREAT
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Weekly Package Plans - Fresh, Healthy Food Delivered Daily
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-white/10 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 ${
                plan.popular ? "border-golden" : "border-golden/30"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-golden via-golden-dark to-amber-500 text-terracotta-dark px-6 py-2 rounded-full flex items-center space-x-1 shadow-lg">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-bold text-sm">MOST POPULAR</span>
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Circular Food Container Image */}
                <div className="relative mb-6 flex justify-center">
                  {plan.name === "Premium Plan" && (
                    <div className="relative">
                      <img
                        src="/Ragi_Java.jpg"
                        alt="Ragi Java - Energy boosting drink"
                        className="w-48 h-48 rounded-full object-cover shadow-2xl border-4 border-golden/30 bg-white"
                      />
                      <div className="absolute -top-1 -right-1 bg-golden text-terracotta-dark text-xs font-bold px-2 py-1 rounded-full border-2 border-white">
                        ⭐ SPECIAL
                      </div>
                    </div>
                  )}
                  {plan.name === "Silver Plan" && (
                    <img
                      src="/fruit-box.jpg"
                      alt="9-Compartment Fruit Box"
                      className="w-48 h-48 rounded-full object-cover shadow-2xl border-4 border-golden/30 bg-white"
                    />
                  )}
                  {plan.name === "Gold Plan" && (
                    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-white via-gray-50 to-white shadow-2xl flex items-center justify-center border-4 border-golden/30">
                      <div className="text-7xl transform hover:scale-110 transition-transform duration-300">
                        {plan.icon}
                      </div>
                    </div>
                  )}
                  {/* Decorative leaves */}
                  <div className="absolute -top-2 -right-2 text-4xl opacity-30">
                    🌿
                  </div>
                  <div className="absolute -bottom-2 -left-2 text-4xl opacity-30">
                    🌿
                  </div>
                </div>

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-white/80 text-sm">{plan.description}</p>
                </div>

                <div className="text-center mb-6">
                  <span className={`text-5xl font-bold text-golden`}>
                    ₹{plan.price}
                  </span>
                  <p className="text-white/80 text-sm mt-1">per week</p>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-white/90">
                      <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleWhatsApp(plan.name, plan.price)}
                  className={`w-full py-4 rounded-full font-bold text-lg text-white bg-gradient-to-r ${plan.gradient} shadow-lg hover:shadow-xl transition-all transform hover:scale-105`}
                >
                  Subscribe via WhatsApp
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-8 md:p-12 border border-golden/20"
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4">⚡</div>
              <Zap className="w-12 h-12 text-golden mx-auto mb-4" />
              <h3 className="font-bold text-lg text-white mb-2">Flexible</h3>
              <p className="text-white/80 text-sm">Cancel or pause anytime</p>
            </div>
            <div className="text-center">
              <div className="mb-4">🥬</div>
              <Zap className="w-12 h-12 text-golden mx-auto mb-4" />
              <h3 className="font-bold text-lg text-white mb-2">Fresh Daily</h3>
              <p className="text-white/80 text-sm">Always delivered fresh</p>
            </div>
            <div className="text-center">
              <div className="mb-4">✨</div>
              <Zap className="w-12 h-12 text-golden mx-auto mb-4" />
              <h3 className="font-bold text-lg text-white mb-2">Hygienic</h3>
              <p className="text-white/80 text-sm">
                Safe and clean preparation
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Section in Plans */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12 bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-golden/20"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Start?
          </h3>
          <p className="text-white/80 mb-6">
            Contact us directly for custom packages or special requests
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:+919704053533"
              className="flex items-center space-x-2 px-6 py-3 bg-golden text-terracotta-dark rounded-full font-semibold hover:bg-golden-dark transition-all"
            >
              <span>📞 Call Us</span>
            </a>
            <button
              onClick={() => {
                const message = encodeURIComponent(
                  "Hello! I'm interested in Joys Treat's plans."
                );
                const url = `https://wa.me/9704053533?text=${message}`;
                const newWindow = window.open(
                  url,
                  "_blank",
                  "noopener,noreferrer"
                );
                if (newWindow) newWindow.opener = null;
                toast.success("Opening WhatsApp...");
              }}
              className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition-all"
            >
              <span>💬 WhatsApp</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Plans;
