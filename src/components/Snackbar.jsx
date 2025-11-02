import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, Check, Info, XCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

const Snackbar = ({ message, type = 'info', duration = 4000, onClose }) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  const variants = {
    info: { bg: 'bg-blue-500', icon: <Info className="w-5 h-5" /> },
    success: { bg: 'bg-green-500', icon: <Check className="w-5 h-5" /> },
    warning: { bg: 'bg-yellow-500', icon: <AlertCircle className="w-5 h-5" /> },
    error: { bg: 'bg-red-500', icon: <XCircle className="w-5 h-5" /> },
  }

  const { bg, icon } = variants[type]

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className={`${bg} text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-3 min-w-[300px] max-w-md mx-auto`}
    >
      {icon}
      <p className="flex-1">{message}</p>
    </motion.div>
  )
}

export default Snackbar




