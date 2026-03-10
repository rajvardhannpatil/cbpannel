import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import LoadingSpinner from './LoadingSpinner';

const SmoothLink = ({ 
  to, 
  children, 
  className = '', 
  onClick,
  replace = false,
  ...props 
}) => {
  const [isNavigating, setIsNavigating] = useState(false);
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
    
    // Only show loading for internal navigation
    if (to && !to.startsWith('http') && !to.startsWith('mailto')) {
      setIsNavigating(true);
      
      // Scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      // Reset after navigation
      setTimeout(() => setIsNavigating(false), 300);
    }
  };

  if (to && (to.startsWith('http') || to.startsWith('mailto'))) {
    return (
      <a 
        href={to} 
        className={className}
        onClick={handleClick}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      to={to}
      onClick={handleClick}
      className={`relative ${className} ${isNavigating ? 'opacity-75' : ''}`}
      replace={replace}
      {...props}
    >
      {isNavigating && (
        <span className="absolute -top-1 -right-1">
          <LoadingSpinner size="sm" />
        </span>
      )}
      {children}
    </Link>
  );
};

export default SmoothLink;

