import { useNavigate } from 'react-router-dom';
import { useCallback } from 'react';

export const useSmoothNavigate = () => {
  const navigate = useNavigate();

  const smoothNavigate = useCallback((to, options = {}) => {
    // Scroll to top smoothly before navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Small delay for smooth scroll
    setTimeout(() => {
      navigate(to, options);
    }, 100);
  }, [navigate]);

  return smoothNavigate;
};

