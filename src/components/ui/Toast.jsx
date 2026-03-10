import { useEffect } from 'react';
import { HiCheckCircle, HiXCircle, HiInformationCircle, HiX } from 'react-icons/hi';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const types = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: HiCheckCircle,
      iconColor: 'text-green-400',
      text: 'text-green-800',
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: HiXCircle,
      iconColor: 'text-red-400',
      text: 'text-red-800',
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: HiInformationCircle,
      iconColor: 'text-blue-400',
      text: 'text-blue-800',
    },
  };

  const config = types[type];
  const Icon = config.icon;

  return (
    <div
      className={`fixed top-4 right-4 z-50 max-w-sm w-full ${config.bg} ${config.border} border rounded-lg shadow-lg p-4 animate-slide-in`}
    >
      <div className="flex items-start">
        <Icon className={`w-5 h-5 ${config.iconColor} flex-shrink-0 mt-0.5`} />
        <div className={`ml-3 flex-1 ${config.text}`}>
          <p className="text-sm font-medium">{message}</p>
        </div>
        <button
          onClick={onClose}
          className={`ml-4 ${config.text} hover:opacity-75`}
        >
          <HiX className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Toast;

