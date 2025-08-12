import { useEffect, useState } from "react";

export default function useMouseFollower(smoothness = 0.1) {
  const [inner, setInner] = useState({ x: 0, y: 0 });
  const [outer, setOuter] = useState({ x: 0, y: 0 });
  const [target, setTarget] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setInner({ x: e.clientX, y: e.clientY });
      setTarget({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);

    let frame;
    const animate = () => {
      setOuter(prev => ({
        x: prev.x + (target.x - prev.x) * smoothness,
        y: prev.y + (target.y - prev.y) * smoothness,
      }));
      frame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frame);
    };
  }, [target, smoothness]);

  return { inner, outer };
}
