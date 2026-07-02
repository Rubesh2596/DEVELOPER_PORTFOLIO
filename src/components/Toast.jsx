import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiXCircle, FiX } from 'react-icons/fi';

const Toast = ({ isVisible, message, type = 'success', onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
          className="fixed bottom-8 right-8 z-[100] flex items-center gap-4 bg-surface border border-gray-100 shadow-2xl rounded-2xl p-4 pr-12 min-w-[300px]"
        >
          {/* Icon */}
          <div className="flex-shrink-0">
            {type === 'success' ? (
              <FiCheckCircle className="w-6 h-6 text-emerald-500" />
            ) : (
              <FiXCircle className="w-6 h-6 text-red-500" />
            )}
          </div>
          
          {/* Message Content */}
          <div className="flex-1 pt-0.5">
            <p className="text-sm font-semibold text-textPrimary">
              {type === 'success' ? 'Success!' : 'Error'}
            </p>
            <p className="text-sm text-textSecondary mt-1">
              {message}
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-textSecondary hover:text-textPrimary transition-colors"
            aria-label="Close"
          >
            <FiX className="w-4 h-4" />
          </button>
          
          {/* Progress Bar */}
          <motion.div
            initial={{ width: '100%' }}
            animate={{ width: '0%' }}
            transition={{ duration: 5, ease: 'linear' }}
            className={`absolute bottom-0 left-0 h-1 rounded-bl-2xl ${
              type === 'success' ? 'bg-emerald-500' : 'bg-red-500'
            }`}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
