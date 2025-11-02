import { motion } from 'framer-motion'

const FruitBox = ({ imageSrc, showLabel = true }) => {
  return (
    <div className="flex justify-center items-center py-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        {/* Image Container */}
        <div className="relative">
          <motion.img
            src={imageSrc || '/fruit-box.jpg'}
            alt="Joys Treat 9-Compartment Fruit Box"
            className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-full shadow-2xl border-8 border-golden/30 bg-white"
            animate={{
              rotate: 360
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            onError={(e) => {
              // Fallback if image doesn't load
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
          
          {/* Fallback if image doesn't load */}
          <div className="hidden w-80 h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-amber-50 to-orange-50 shadow-2xl border-8 border-white items-center justify-center">
            <div className="text-6xl">🥗</div>
          </div>

          {/* Decorative sparkles */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-4xl animate-pulse">✨</div>
          <div className="absolute top-1/2 right-0 translate-x-4 text-3xl animate-pulse" style={{ animationDelay: '1s' }}>✨</div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 text-4xl animate-pulse" style={{ animationDelay: '2s' }}>✨</div>
          <div className="absolute top-1/2 left-0 -translate-x-4 text-3xl animate-pulse" style={{ animationDelay: '0.5s' }}>✨</div>
        </div>

        {/* Label */}
        {showLabel && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-center"
          >
            <div className="inline-block bg-gradient-to-r from-golden to-amber-500 text-terracotta-dark px-8 py-3 rounded-full font-bold text-xl shadow-lg">
              🥗 Our Signature Fruit Box 🥗
            </div>
            <p className="text-white mt-3 text-lg font-medium">
              Fresh • Healthy • Delicious
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

export default FruitBox

