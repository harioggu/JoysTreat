import { motion } from "framer-motion";
import BentoGrid from "./BentoGrid";
import FruitBox from "./FruitBox";

const Gallery = () => {
  // Featured Product Section
  const galleryItems = [
    {
      icon: "🥗",
      title: "Fresh Fruits",
      description: "A colorful mix of seasonal fruits packed with vitamins",
      span: 1,
      bg: "from-yellow-500/20 via-orange-500/20 to-red-500/20",
      image: null,
    },
    {
      icon: "🥚",
      title: "Boiled Eggs",
      description: "High-quality eggs, perfectly cooked every time",
      span: 1,
      bg: "from-yellow-400/20 via-orange-400/20 to-yellow-500/20",
      image: null,
    },
    {
      icon: "🌱",
      title: "Sprouts",
      description: "Fresh moong sprouts for your daily nutrition",
      span: 1,
      bg: "from-green-500/20 to-green-600/20",
      image: null,
    },
    {
      icon: "☕",
      title: "Ragi Java",
      description: "Traditional ragi coffee - Our special energy drink!",
      span: 2,
      bg: "from-amber-700/20 to-orange-800/20",
      image: "/Ragi_Java.jpg",
      special: true,
    },
  ];

  return (
    <section
      id="gallery"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-terracotta-dark to-terracotta"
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
            Our{" "}
            <span className="text-golden font-dancing">Fresh Offerings</span>
          </h2>
          <p className="text-xl text-white/80">
            Discover our delicious and nutritious meal
          </p>
        </motion.div>

        <BentoGrid items={galleryItems} />

        {/* Featured Fruit Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Signature{" "}
            <span className="text-golden font-dancing">Fruit Box</span>
          </h3>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Our exclusive snack tray featuring fresh fruits, boiled eggs, and
            sprouted moong beans
          </p>
          <FruitBox imageSrc="/fruit-box.jpg" showLabel={true} />

          {/* Features */}
          <div className="grid md:grid-cols-4 gap-4 mt-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-golden/20"
            >
              <div className="text-4xl mb-2">🍎</div>
              <p className="text-white text-sm">Fresh Fruits</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-golden/20"
            >
              <div className="text-4xl mb-2">🥚</div>
              <p className="text-white text-sm">Protein Rich</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-golden/20"
            >
              <div className="text-4xl mb-2">🌱</div>
              <p className="text-white text-sm">Sprouted</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-golden/20"
            >
              <div className="text-4xl mb-2">🌿</div>
              <p className="text-white text-sm">All Natural</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
