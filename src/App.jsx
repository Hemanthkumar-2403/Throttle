import { useEffect, useRef } from "react";

function ThrottleScrollDemo() {
  const isThrottled = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      // If throttled, ignore this event
      if (isThrottled.current) return;

      console.log("Throttled Scroll Y:", window.scrollY);

      // Lock execution
      isThrottled.current = true;

      // Unlock after 500ms
      setTimeout(() => {
        isThrottled.current = false;
      }, 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ height: "200vh", padding: "40px" }}>
      <h2>Scroll down (Throttled)</h2>
      <p>Check console — logs once every 500ms</p>
    </div>
  );
}


export default ThrottleScrollDemo
