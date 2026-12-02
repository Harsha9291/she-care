import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Leaf, Sparkles, Check } from "lucide-react";

import neem from "../assets/neem-care.webp";
import lavender from "../assets/lavender-fresh.webp";
import rose from "../assets/rose-soft.webp";
import aloe from "../assets/aloe-vera-soothing.webp";
import mint from "../assets/mint-cool.webp";

const flavours = [
  {
    name: "Neem Care",
    tag: "Natural Freshness",
    desc: "Inspired by neem, a herb traditionally loved for everyday freshness. Made for the days you want to feel clean and confident.",
    points: ["Herbal inspired", "All-day freshness", "Gentle on skin"],
    image: neem,
    color: "#DDF4CF",
    shadow: "#B4E89E",
  },
  {
    name: "Lavender Fresh",
    tag: "Calm & Relax",
    desc: "A soft lavender touch that keeps you feeling calm and relaxed, even on your most demanding days.",
    points: ["Soothing feel", "Light fragrance", "Soft comfort"],
    image: lavender,
    color: "#EBDDFB",
    shadow: "#D9BDF5",
  },
  {
    name: "Rose Soft",
    tag: "Gentle Comfort",
    desc: "Delicate rose-inspired softness for a comfortable, cared-for feeling from morning to night.",
    points: ["Ultra soft layer", "Delicate touch", "Everyday comfort"],
    image: rose,
    color: "#FFE1E8",
    shadow: "#FFC5D1",
  },
  {
    name: "Aloe Vera Soothing",
    tag: "Cool & Soothing",
    desc: "Aloe vera inspired care that feels cool and soothing, made for sensitive and active days.",
    points: ["Skin-friendly feel", "Cooling comfort", "Sensitive care"],
    image: aloe,
    color: "#DDF3D2",
    shadow: "#BCE6A9",
  },
  {
    name: "Mint Cool",
    tag: "Cool Confidence",
    desc: "A crisp mint-inspired freshness that keeps you feeling light, cool and energetic through the day.",
    points: ["Cooling freshness", "Light & breathable", "Active-day ready"],
    image: mint,
    color: "#D8F5ED",
    shadow: "#B3EBDD",
  },
];

function FlavourRow({ item, index }) {
  const ref = useRef(null);
  const reverse = index % 2 !== 0;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const imageRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [reverse ? 6 : -6, reverse ? -6 : 6]
  );
  const blobScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.9, 1.03, 0.92]
  );

  return (
    <div
      ref={ref}
      className={`relative grid items-center gap-5 py-4 md:grid-cols-2 md:gap-8 md:py-5 ${
        reverse ? "md:[&>div:first-child]:order-2" : ""
      }`}
    >
      {/* IMAGE SIDE */}
      <div className="relative flex items-center justify-center">
        {/* Glow blob */}
        <motion.div
          style={{
            scale: blobScale,
            background: `radial-gradient(circle at 30% 30%, ${item.color}, ${item.shadow})`,
            boxShadow: `0 20px 50px -18px ${item.shadow}`,
          }}
          className="absolute h-44 w-44 rounded-[42%_58%_55%_45%/50%_45%_55%_50%] sm:h-56 sm:w-56"
        />

        {/* Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{ borderColor: item.shadow }}
          className="absolute h-52 w-52 rounded-full border-2 border-dashed opacity-60 sm:h-64 sm:w-64"
        />

        {/* Image */}
        <motion.div
          style={{ y: imageY, rotate: imageRotate }}
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 py-8 sm:py-10"
        >
          <motion.img
            src={item.image}
            alt={item.name}
            loading="lazy"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="h-36 w-36 object-contain drop-shadow-xl sm:h-44 sm:w-44"
          />
        </motion.div>
      </div>

      {/* TEXT SIDE */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-center md:text-left"
      >
        <span
          style={{ backgroundColor: item.color, color: "#123C22" }}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
        >
          <Sparkles size={11} />
          {item.tag}
        </span>

        <h3 className="mt-2.5 text-2xl font-black tracking-tight text-[#123C22] sm:text-3xl">
          {item.name}
        </h3>

        <div
          style={{ backgroundColor: item.shadow }}
          className="mx-auto mt-2 h-1 w-12 rounded-full md:mx-0"
        />

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#34543A] md:mx-0">
          {item.desc}
        </p>

        <ul className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
          {item.points.map((p, i) => (
            <motion.li
              key={p}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="flex items-center gap-1.5 rounded-full border border-green-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#173D25] shadow-sm"
            >
              <span
                style={{ backgroundColor: item.color }}
                className="flex h-4 w-4 items-center justify-center rounded-full text-green-800"
              >
                <Check size={10} />
              </span>
              {p}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export default function Flavours() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="flavours"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#F7FBF2] via-white to-[#EEF7EA] px-5 py-12 sm:px-8 sm:py-16 lg:px-12"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -left-24 top-20 h-60 w-60 rounded-full bg-green-300/25 blur-[90px]" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-64 w-64 rounded-full bg-lime-300/25 blur-[95px]" />

      {/* Scroll progress line */}
      {/* <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-green-200/50 md:block">
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="h-full origin-top bg-gradient-to-b from-green-500 to-lime-400"
        />
      </div> */}

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-green-200/80 bg-white/85 px-3.5 py-1 text-[11px] font-bold text-[#173D25] shadow-sm backdrop-blur-sm">
            <Leaf size={13} className="fill-green-600 text-green-700" />
            PadKingoo Flavours
          </div>

          <h2 className="mt-3 text-2xl font-black tracking-tight text-[#123C22] sm:text-4xl">
            Pick Your{" "}
            <span className="bg-gradient-to-r from-green-800 via-green-700 to-lime-600 bg-clip-text italic text-transparent">
              Fresh Feeling
            </span>
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#34543A]">
            Five herbal-inspired flavours, each designed to make your period
            days feel softer, fresher and more comfortable.
          </p>
        </motion.div>

        {/* Rows */}
        <div className="mt-6">
          {flavours.map((item, i) => (
            <FlavourRow key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}