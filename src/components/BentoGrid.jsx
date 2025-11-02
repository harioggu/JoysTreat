import { motion } from 'framer-motion'

const BentoGrid = ({ items }) => {
  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <motion.div
      variants={gridVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr"
      style={{ gridAutoRows: 'auto' }}
    >
      {items.map((item, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          className={`rounded-3xl bg-gradient-to-br ${item.bg || 'from-white/10 to-white/5'} backdrop-blur-sm p-6 border border-golden/20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] ${
            item.span === 2 ? 'md:col-span-2' : ''
          } ${item.span === 3 ? 'md:col-span-3' : ''} ${
            item.row === 2 ? 'md:row-span-2' : ''
          }`}
        >
          {item.image ? (
            <div className="flex flex-col items-center mb-4">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-golden/30 mb-4"
                />
                {item.special && (
                  <div className="absolute -top-2 -right-2 bg-golden text-terracotta-dark text-xs font-bold px-3 py-1 rounded-full border-2 border-white shadow-lg animate-pulse">
                    ⭐ SPECIAL
                  </div>
                )}
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 text-center">{item.title}</h3>
              <p className="text-white/80 text-center">{item.description}</p>
            </div>
          ) : (
            <div className="flex items-start mb-4">
              {item.icon && (
                <div className="text-6xl mr-4">{item.icon}</div>
              )}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/80">{item.description}</p>
              </div>
            </div>
          )}
          {item.children}
        </motion.div>
      ))}
    </motion.div>
  )
}

export default BentoGrid

