import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { useToast } from "./Toast";

const Contact = () => {
  const { toast } = useToast();

  const handleWhatsApp = (plan = null) => {
    let message = "Hello! I'm interested in Joys Treat's healthy food options.";
    if (plan) {
      message = `Hello! I'd like to subscribe to the ${plan} plan.`;
    }
    const url = `https://wa.me/9704053533?text=${encodeURIComponent(message)}`;
    const newWindow = window.open(url, "_blank", "noopener,noreferrer");
    if (newWindow) newWindow.opener = null;
    toast.info("Opening WhatsApp...");
  };

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-terracotta-dark"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Get in <span className="text-golden font-dancing">Touch</span>
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Have questions or ready to start eating healthy? We're here to help!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-golden/20">
              <MessageCircle className="w-8 h-8 text-green-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">WhatsApp</h3>
              <p className="text-white/80 mb-4">Chat with us instantly!</p>
              <button
                onClick={() => handleWhatsApp()}
                className="bg-green-500 text-white px-6 py-2 rounded-full hover:bg-green-600 transition-all transform hover:scale-105"
              >
                Open WhatsApp
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-golden/20">
              <Mail className="w-8 h-8 text-golden mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-white/80">joystreatinfo@gmail.com</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-golden/20">
              <MapPin className="w-8 h-8 text-golden mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Delivery</h3>
              <p className="text-white/80">
                Available at surroundings of MB university
              </p>
            </div>
          </motion.div>

          {/* Quick Action Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-golden via-golden-dark to-amber-500 p-8 rounded-3xl shadow-2xl text-terracotta"
          >
            <h3 className="text-3xl font-bold mb-6">Order Now! 📞</h3>
            <p className="text-lg mb-8 opacity-90">
              Ready to start your healthy journey? Click the button below to
              order via WhatsApp. We're always here to help you choose the
              perfect plan for your needs!
            </p>
            <button
              onClick={() => handleWhatsApp()}
              className="w-full bg-terracotta-dark text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-terracotta transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
            >
              <MessageCircle size={24} />
              <span>Chat with Us on WhatsApp</span>
            </button>
            <div className="mt-6 text-center text-sm opacity-80">
              <p className="mb-2">📍 Campus Address</p>
              <p>📱 +91 9704053533</p>
              <p>📱 +91 8179099445</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
