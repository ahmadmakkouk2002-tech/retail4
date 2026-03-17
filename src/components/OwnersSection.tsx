import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HardHat, AlertTriangle, Paintbrush, ArrowRight } from "lucide-react";

// New images for the carousels
import scissorLift from "@/assets/scissor-lift.jpg";
import electrical from "@/assets/electrical.jpg";
import snaking from "@/assets/snaking.jpg";
import hydroTruck from "@/assets/hydro-truck.png";
import work1 from "@/assets/1.jpg";

import image1 from "@/assets/work/room/051_AquitaineCt_May2023(1).jpg";
import image2 from "@/assets/work/room/085_TV_AquitaneCt_May2023(1).jpg";
import image3 from "@/assets/work/room/151_AquitaineCt_May2023(1).jpg";
import image4 from "@/assets/work/room/182_AquitaneCt_May2023(1).jpg";
import image5 from "@/assets/work/room/196_AquitaineCt_May2023(1).jpg";
import image6 from "@/assets/work/room/2-5(16)(1).jpg";
import image7 from "@/assets/work/room/2-5(5)(1).jpg";
import image8 from "@/assets/work/room/DSC_0229-HDR-EditFinal(1).jpg";
import image9 from "@/assets/work/room/DSC_0250-EditFinal(1).jpg";
import image10 from "@/assets/work/room/DSC_0267-HDR-EditFinal(1).jpg";
import image11 from "@/assets/work/room/DSC_0280-HDR-EditFinal(1).jpg";
import image12 from "@/assets/work/room/DSC_0295-EditFinal(1).jpg";
import image13 from "@/assets/work/room/DSC_0375-HDR-EditFinal(1).jpg";
import image14 from "@/assets/work/room/DSC_0391-HDR-EditFinal(1).jpg";
import image15 from "@/assets/work/room/DSC_0452-HDR-EditFinal(1).jpg";
import image16 from "@/assets/work/room/Final-1-2(1).jpg";
import image17 from "@/assets/work/room/Hulbert(1).jpg";
import image18 from "@/assets/work/room/IMG_1626(1).jpeg";
import image19 from "@/assets/work/room/IMG_1634(1).jpeg";
import image20 from "@/assets/work/room/New(1).jpg";

const constructionImages = [scissorLift, electrical, snaking, hydroTruck, work1];
const remodelingImages = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
  image10,
  image11,
  image12,
  image13,
  image14,
  image15,
  image16,
  image17,
  image18,
  image19,
  image20,
];

// Original, always-on carousel hook
const useImageCarousel = (images: string[], interval = 4000) => {
  const [index, setIndex] = useState(0);
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length]);

  useEffect(() => {
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [next, interval]);

  return { current: images[index], index };
};

const OwnersSection = () => {
  const construction = useImageCarousel(constructionImages);
  const remodeling = useImageCarousel(remodelingImages, 5000);

  return (
    <section className="relative">
      <div className="grid md:grid-cols-2 min-h-[420px]">
        {/* Construction & Emergency Side */}
        <Link to="/facility-emergency" className="group relative overflow-hidden block">
          {constructionImages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Construction and emergency services"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 ${
                i === construction.index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-primary/70 transition-opacity duration-500 group-hover:bg-primary/50" />

          {/* Door effect */}
          <div className="absolute inset-0 z-10 flex pointer-events-none">
            <div className="w-1/2 h-full bg-primary origin-left transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] group-hover:-rotate-y-90"
                 style={{ transformOrigin: "left center" }} />
            <div className="w-1/2 h-full bg-primary origin-right transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] group-hover:rotate-y-90"
                 style={{ transformOrigin: "right center" }} />
          </div>

          <div className="relative z-20 flex flex-col items-center justify-center h-full min-h-[420px] text-center px-8 py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-center gap-3 mb-2">
                <HardHat className="w-7 h-7 text-accent" />
                <AlertTriangle className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display text-gold leading-tight">
                Facility Maintenance &<br />Emergency
              </h2>
              <p className="font-body text-gold-light/70 max-w-sm mx-auto">
                24/7 emergency response and proactive maintenance to keep your facility running smoothly.
              </p>
              <span className="inline-flex items-center gap-2 font-body font-semibold text-accent mt-4 transition-transform duration-300 group-hover:translate-x-2">
                Explore Services <ArrowRight className="w-4 h-4" />
              </span>
            </motion.div>
          </div>
        </Link>

        {/* Remodeling Side */}
        <Link to="/construction-remodeling" className="group relative overflow-hidden block">
          {remodelingImages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Remodeling services"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 ${
                i === remodeling.index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-secondary/75 transition-opacity duration-500 group-hover:bg-secondary/50" />

          {/* Door effect */}
          <div className="absolute inset-0 z-10 flex pointer-events-none">
            <div className="w-1/2 h-full bg-secondary origin-left transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] group-hover:-rotate-y-90"
                 style={{ transformOrigin: "left center" }} />
            <div className="w-1/2 h-full bg-secondary origin-right transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] group-hover:rotate-y-90"
                 style={{ transformOrigin: "right center" }} />
          </div>

          <div className="relative z-20 flex flex-col items-center justify-center h-full min-h-[420px] text-center px-8 py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-center gap-3 mb-2">
                <Paintbrush className="w-7 h-7 text-accent" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display text-gold leading-tight">
                Construction & Remodeling
              </h2>
              <p className="font-body text-gold-light/70 max-w-sm mx-auto">
                Custom builds, renovations, and expert remodeling for homes and businesses.
              </p>
              <span className="inline-flex items-center gap-2 font-body font-semibold text-accent mt-4 transition-transform duration-300 group-hover:translate-x-2">
                Explore Services <ArrowRight className="w-4 h-4" />
              </span>
            </motion.div>
          </div>
        </Link>
      </div>
    </section>
  );
};

export default OwnersSection;
