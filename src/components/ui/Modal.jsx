import { useEffect } from 'react';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-6xl',
  };

  return (
    <div 
      className="fixed inset-0 z-[9999] overflow-y-auto"
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0,
        zIndex: 9999
      }}
    >
      {/* Backdrop Overlay - Transparent */}
      <div
        className="fixed inset-0 bg-transparent"
        onClick={onClose}
        style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0,
          zIndex: 10000
        }}
      />
      
      {/* Modal Content */}
      <div 
        className="flex min-h-screen items-start justify-center p-4 sm:p-6"
        style={{ 
          minHeight: '100vh',
          position: 'relative',
          zIndex: 10001,
          padding: '1rem',
          paddingTop: '2rem'
        }}
      >
        <div 
          className={`relative bg-white rounded-xl shadow-2xl mx-auto overflow-hidden flex flex-col border-2 border-gray-200`}
          onClick={(e) => e.stopPropagation()}
          style={{ 
            zIndex: 10001,
            width: size === 'xl' || size === 'full' ? '95%' : size === 'lg' ? '90%' : '85%',
            maxWidth: size === 'xl' ? '64rem' : size === 'full' ? '90rem' : size === 'lg' ? '56rem' : size === 'md' ? '40rem' : '32rem',
            height: '85vh',
            minHeight: '80vh'
          }}
        >
          {/* Header */}
          <div className="flex-shrink-0 bg-white border-b border-gray-200 px-6 sm:px-8 py-5 flex items-center justify-between">
            <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 focus:outline-none transition-colors p-2 rounded-lg hover:bg-gray-100"
              aria-label="Close modal"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Content - Scrollable */}
          <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 sm:py-8" style={{ height: 'calc(85vh - 80px)' }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;

