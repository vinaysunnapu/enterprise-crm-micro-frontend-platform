import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function NavigationEventListener() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleNavigation = (event) => {
      const path = event.detail?.path;
      if (path) {
        navigate(path);
      }
    };

    window.addEventListener("mfe:navigate", handleNavigation);
    return () => window.removeEventListener("mfe:navigate", handleNavigation);
  }, [navigate]);

  return null;
}
