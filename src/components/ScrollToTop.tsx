import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Attempt to scroll to top immediately with 'instant' behavior to override smooth scrolling
    document.documentElement.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // Optional if you want to skip smooth scrolling
    });
    document.body.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
    // Fallback to window.scrollTo which is the most standard
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}