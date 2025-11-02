import { motion } from "framer-motion";
import { Target, Heart, Zap } from "lucide-react";
import Accordion from "./Accordion";

const About = () => {
  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Our Mission",
      description:
        "To make healthy eating accessible and affordable for every student.",
      emoji: "🎯",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Fresh & Healthy",
      description:
        "All our ingredients are sourced fresh daily and prepared with care.",
      emoji: "❤️",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Quick Delivery",
      description: "Fast and reliable delivery to your campus location.",
      emoji: "⚡",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-terracotta to-terracotta-dark"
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
            About <span className="text-golden font-dancing">Joys Treat</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            We're on a mission to fuel university students with fresh,
            nutritious food that fits their busy lifestyle and budget.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-golden/20"
          >
            <div className="space-y-6">
              <div className="text-6xl mb-4">🎓</div>
              <h3 className="text-3xl font-bold text-white mb-4">Our Story</h3>
              <p className="text-white/90 leading-relaxed">
                As former university students, we know the struggle of balancing
                studies, social life, and healthy eating. Finding nutritious,
                affordable food on campus was always a challenge. That's why we
                created Joys Treat – to provide fresh, delicious, and
                budget-friendly meal options that fuel your academic journey.
              </p>
              <p className="text-white/90 leading-relaxed">
                Every fruit bowl is carefully crafted with the freshest
                ingredients. Our boiled eggs are perfectly cooked, and our ragi
                java provides sustained energy for those long study sessions. We
                believe that eating well shouldn't be complicated or expensive.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 border border-golden/20">
                <img
                  src="/fruit-box.jpg"
                  alt="Fresh Fruits"
                  className="w-full h-32 object-cover rounded-xl mb-3"
                />
                <h4 className="font-semibold text-white">Fresh Fruits</h4>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 border border-golden/20">
                <div className="text-5xl mb-3">🥚</div>
                <h4 className="font-semibold text-white">Protein Rich</h4>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 border border-golden/20 relative">
                <div className="absolute -top-2 -right-2 bg-golden text-terracotta-dark text-xs font-bold px-2 py-1 rounded-full border-2 border-white z-10">
                  ⭐ SPECIAL
                </div>
                <img
                  src="/Ragi_ja.jpg"
                  alt="Ragi Java"
                  className="w-full h-32 object-cover rounded-xl mb-3"
                />
                <h4 className="font-semibold text-white">Ragi Java</h4>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 border border-golden/20">
                <div className="text-5xl mb-3">💚</div>
                <h4 className="font-semibold text-white">Healthy Living</h4>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 border border-golden/20"
            >
              <div className="text-golden mb-4">{feature.icon}</div>
              <div className="text-4xl mb-3">{feature.emoji}</div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-white/80">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            <Accordion title="What makes your food healthy?" defaultOpen>
              <p className="text-white/80">
                Our meals are prepared with fresh, locally sourced ingredients
                daily. We focus on whole foods - fresh fruits, perfectly boiled
                eggs, and traditional ragi java without any preservatives or
                artificial additives.
              </p>
            </Accordion>
            <Accordion title="How do I cancel or pause my subscription?">
              <p className="text-white/80">
                Simply message us on WhatsApp and let us know when you'd like to
                pause or cancel. There's no commitment - you can adjust your
                plan anytime to fit your schedule.
              </p>
            </Accordion>
            <Accordion title="Do you deliver on weekends?">
              <p className="text-white/80">
                Yes! We deliver Monday through Friday. Saturday and Sunday
                deliveries are available upon request for special occasions or
                exams.
              </p>
            </Accordion>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
