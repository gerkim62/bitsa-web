import { useEffect, useState } from "react";

import { useScrollDirection } from "use-scroll-direction";

export default function useScrollAwareNav() {
  const { scrollDirection } = useScrollDirection();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScrollDirection = () => {
      if (scrollDirection === "UP") {
        setVisible(true);
      } else if (scrollDirection === "DOWN") {
        setVisible(false);
      }
    };

    handleScrollDirection();
  }, [scrollDirection]);

  return {
    showNav: visible,
    scrollDirection,
  };
}
