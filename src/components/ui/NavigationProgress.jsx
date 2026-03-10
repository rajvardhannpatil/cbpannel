import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const NavigationProgress = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setProgress(20);

    const timer1 = setTimeout(() => setProgress(50), 50);
    const timer2 = setTimeout(() => setProgress(70), 150);
    const timer3 = setTimeout(() => setProgress(90), 250);
    const timer4 = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setIsLoading(false);
        setProgress(0);
      }, 300);
    }, 350);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [location.pathname]);

  if (!isLoading && progress === 0) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-0.5 bg-gray-200/50">
      <div
        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 transition-all duration-300 ease-out shadow-lg shadow-indigo-500/50"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default NavigationProgress;
