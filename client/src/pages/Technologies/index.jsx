import { useEffect } from "react";
import gsap from "gsap";
import "../../assets/css/technologies.css";
import Compass from "../../components/Compass";

const Technologies = () => {
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      ".compass-title",
      { opacity: 0 },
      { opacity: 1, duration: 0.65, ease: "power2.out" }
    );
    return () => tl.kill();
  }, []);

  return (
    <div id="tech-cont">
      <p className="compass-title">
        {/* Touch screens can't hover, so they get their own wording (CSS swaps them) */}
        <span className="compass-title-pointer">
          Hover, swipe, or pick a heading below to chart a course through my skills!
        </span>
        <span className="compass-title-touch">
          Swipe the compass or tap a heading below to chart a course through my skills!
        </span>
      </p>
      <Compass />
    </div>
  );
};

export default Technologies;
