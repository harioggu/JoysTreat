import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useToast } from "./Toast";
import FruitBox from "./FruitBox";

const Hero = () => {
  const { toast } = useToast();

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      "Hello! I'd like to order from Joys Treat."
    );
    const url = `https://wa.me/9704053533?text=${message}`;
    const newWindow = window.open(url, "_blank", "noopener,noreferrer");
    if (newWindow) newWindow.opener = null;
    toast.success("Redirecting to WhatsApp...");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden">
      {/* Animated background decoration */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-20 left-10 text-8xl">🌿</div>
        <div className="absolute top-40 right-20 text-7xl">🍓</div>
        <div className="absolute bottom-20 left-20 text-9xl">🥗</div>
        <div className="absolute bottom-40 right-10 text-8xl">🥚</div>
        <div className="absolute top-1/2 left-1/4 text-6xl">🍇</div>
        <div className="absolute top-1/3 right-1/3 text-7xl">🍊</div>
      </div>

      {/* Floating leaf decorations */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-32 left-20 rotate-12 opacity-30">🌿</div>
        <div className="absolute top-48 right-32 -rotate-12 opacity-30">🌿</div>
        <div className="absolute bottom-32 left-40 rotate-45 opacity-30">
          🌿
        </div>
        <div className="absolute bottom-48 right-20 -rotate-45 opacity-30">
          🌿
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
      >
        {/* Special Offer Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6"
        >
          <h2 className="text-4xl md:text-6xl font-dancing font-bold text-golden">
            Special Offer
          </h2>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white"
        >
          JOYS TREAT
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-12 max-w-3xl mx-auto font-medium"
        >
          Healthy Fruit Bowls, Boiled Eggs & Ragi Java
          <br />
          <span className="text-golden">For Busy University Students</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            to="/plans"
            className="group px-10 py-5 bg-golden text-terracotta-dark rounded-full font-bold text-lg shadow-2xl hover:shadow-golden/50 transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
          >
            <span>View Plans</span>
            <ArrowRight
              className="group-hover:translate-x-1 transition-transform"
              size={24}
            />
          </Link>

          <button
            onClick={handleWhatsAppOrder}
            className="group px-10 py-5 bg-white/10 backdrop-blur-sm border-2 border-golden text-golden rounded-full font-bold text-lg shadow-2xl hover:bg-white/20 transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
          >
            <Play size={24} />
            <span>Order via WhatsApp</span>
          </button>
        </motion.div>

        {/* Featured Fruit Box Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-16 mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
            Our Signature{" "}
            <span className="text-golden font-dancing">Fruit Box</span>
          </h3>
          <FruitBox imageSrc="/fruit-box.jpg" showLabel={true} />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-white"
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-golden/20">
            <div className="text-4xl font-bold text-golden mb-2">Homely</div>
            <div className="text-sm opacity-90">Hygenic</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-golden/20">
            <div className="text-4xl font-bold text-golden mb-2">5★</div>
            <div className="text-sm opacity-90">Rated Service</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-golden/20">
            <div className="text-4xl font-bold text-golden mb-2">Fresh</div>
            <div className="text-sm opacity-90">Daily Delivery</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-golden rounded-full flex justify-center">
          <div className="w-1 h-3 bg-golden rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
