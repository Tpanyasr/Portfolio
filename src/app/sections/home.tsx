import "@styles/home.css";
import TypingAnimation from "../animations/typeAnimation";

export default function HomeSection() {
  return (
    <section id="home">
  <div className="wave">
    <span></span>
    <span></span>
    <span></span>
  </div>
  <div className="content">
      <TypingAnimation />
  
  </div>
    </section>
  );
}