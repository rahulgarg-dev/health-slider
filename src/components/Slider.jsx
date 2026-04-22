import { useState, useRef, useEffect } from "react";
import "./Slider.css";

// Slides data 
const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1600&auto=format&fit=crop",
    title: "Physical Health",
    desc: "Maintaining body fitness through exercise & nutrition",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1600&auto=format&fit=crop",
    title: "Mental Wellness",
    desc: "Healthy mind leads to better life decisions",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&auto=format&fit=crop",
    title: "Healthy Lifestyle",
    desc: "Balance diet, sleep & daily routine",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=1600&auto=format&fit=crop",
    title: "Medical Care",
    desc: "Regular checkups & preventive care",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1600&auto=format&fit=crop",
    title: "Balanced Life",
    desc: "Harmony between work & personal life",
  },
];

export default function Slider() {
    // current slide konsi chalri hai
  const [current, setCurrent] = useState(0);
//   ye fullscreen k liye pure div ko target krega
  const sliderRef = useRef(null);
//   it is used for track fullscreen
  const [isFull, setIsFull] = useState(false);

//   next button function isme agr last slide ni h tho he aage jayega otherwise ni jayega
  const nextSlide = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    }
  };

//   previous button isme agar first slide ni hai tho he piche jao
  const prevSlide = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

//   fullscreen toggle function
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
        // fullscreen on
      sliderRef.current.requestFullscreen();
      setIsFull(true);
    } else {
        // fullscreen off
      document.exitFullscreen();
      setIsFull(false);
    }
  };

  // Keyboard Controls
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [current]);

  return (
    // main slider container
    <div className="slider" ref={sliderRef}>
      
      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${((current + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Slides */}
      <div
        className="slider-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div className="slide" key={slide.id}>
            <img src={slide.image} alt="" />
            <div className="overlay" />

            <div className="content">
              <h2>{slide.title}</h2>
              <p>{slide.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="controls">
        <button onClick={prevSlide} disabled={current === 0}>
          ◀ Prev
        </button>

        {current < slides.length - 1 && (
          <button onClick={nextSlide}>Next ▶</button>
        )}

        <button onClick={toggleFullScreen}>
          {isFull ? "Exit ⛶" : "Fullscreen ⛶"}
        </button>
      </div>

      {/* Dots */}
      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={index === current ? "dot active" : "dot"}
          />
        ))}
      </div>
    </div>
  );
}