import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const images = [
  "/Drac-Frank.jpg",
  "/EmpireEndingjpeg.jpg",
  "/ghostbusters-stay-puft-proton-pk40502brf5w8f96.gif",
  "/Robocop1692034897.jpg",
  "/icegif-133.gif",
  "/Wizard-of-Oz-Stills-classic-movies-19565921-1720-1149.jpg",
  "/New-Moon-HQ-stills-twilight-series-8655842-2560-1703.jpg",
  "/Training_Day_006.jpg",
  "/TopGun-522.gif",
];

export default function Intro() {
  const navigate = useNavigate();
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFade(true), 19000); // fade 1s before nav
    const navTimer = setTimeout(() => navigate("/home"), 20000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(navTimer);
    };
  }, [navigate]);

  return (
    <motion.div
      className="h-screen w-screen relative bg-black overflow-hidden flex items-center justify-center"
      animate={{ opacity: fade ? 0 : 1 }}
      transition={{ duration: 1 }}
    >
      {/* Image train */}
      <div className="absolute flex space-x-12 z-0 items-center justify-center w-full">
        {images.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            initial={{ x: "-200vw" }} // start completely off-screen
            animate={{ x: 0 }}
            transition={{ duration: 15, delay: 0 }}  
            className="w-72 h-96 object-cover rounded-xl shadow-2xl opacity-70"
          />
        ))}
      </div>

      {/* Cinematic overlay title */}
      <motion.h1
        initial={{ x: "100vw" }}
        animate={{ x: 0, scale: [1,1.15,1], opacity: [1, 0.8, 1] }}
        transition={{ duration: 15, ease: "easeInOut" }}
        className="absolute z-10 text-center text-8xl md:text-9xl font-extrabold tracking-widest drop-shadow-[0_0_40px_rgba(238, 220, 62, 0.95)]"
        style={{ color: "#EEDC3E" }} // my chosen color
      >
        Movie Finder
      </motion.h1>
    </motion.div>
  );
}
