import { useEffect, useState } from "react";
import { useScrollDirection } from "use-scroll-direction";

export default function useScrollAwareNav() {
  const { scrollDirection } = useScrollDirection();
  const [visible, setVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleScrollDirection = () => {
      // Always show nav at the top of the page
      if (scrollY <= 20) {
        setVisible(true);
      } else if (scrollDirection === "UP") {
        setVisible(true);
      } else if (scrollDirection === "DOWN") {
        setVisible(false);
      }
    };

    handleScrollDirection();
  }, [scrollDirection, scrollY]);

  return {
    showNav: visible,
    scrollDirection,
  };
}