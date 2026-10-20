"use client";
import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from "motion/react";

export interface HeroParallaxProduct {
  title: string;
  link: string;
  thumbnail: string;
}

export const HeroParallax = ({
  products,
}: {
  products: HeroParallaxProduct[];
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const springConfig = { stiffness: 220, damping: 28, bounce: 40 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [-120, 680]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [120, -680]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.45], [14, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.6, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.45], [10, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 1], [-30, 70]),
    springConfig
  );

  return (
    <section
      id="sistem-yang-kami-kerjakan"
      tabIndex={-1}
      className="scroll-mt-16 bg-[#F7F7F4] border-b border-[#E2E2DC] focus:outline-none"
    >
      {/* Header Bar - Konsisten dengan tema Avral Tech */}
      <div className="p-4 sm:p-8 lg:p-14 border-b border-[#E2E2DC] bg-white">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md inline-block">
            Portofolio Sistem
          </span>
          <h2 className="mt-2.5 font-sans text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#141416]">
            Sistem yang sudah kami kerjakan
          </h2>
          <p className="mt-2.5 sm:mt-4 font-sans text-sm sm:text-lg leading-relaxed text-[#3F3F46]">
            Contoh sistem web nyata yang sudah dipakai untuk mempermudah pekerjaan toko, koperasi, dan organisasi. Klik kartu sistem untuk melihat alur dan video demonstrasinya.
          </p>
          <div className="mt-3.5 flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse"></span>
            <span>Gulir ke bawah untuk menjelajahi galeri 3D interaktif</span>
          </div>
        </div>
      </div>

      {/* Parallax 3D Scroll Arena */}
      <div
        ref={ref}
        className="h-[180vh] sm:h-[210vh] md:h-[240vh] py-10 sm:py-14 md:py-16 overflow-hidden antialiased relative flex flex-col justify-center [perspective:1000px] [transform-style:preserve-3d]"
      >
        <motion.div
          style={{
            rotateX,
            rotateZ,
            translateY,
            opacity,
          }}
          className="w-full my-auto"
        >
          {/* Baris 1: Geser ke Kanan */}
          <motion.div className="flex flex-row-reverse space-x-reverse space-x-4 sm:space-x-6 md:space-x-8 mb-4 sm:mb-6 md:mb-8">
            {firstRow.map((product, idx) => (
              <ProductCard
                product={product}
                translate={translateX}
                key={`${product.title}-${idx}`}
              />
            ))}
          </motion.div>

          {/* Baris 2: Geser ke Kiri */}
          <motion.div className="flex flex-row space-x-4 sm:space-x-6 md:space-x-8 mb-4 sm:mb-6 md:mb-8">
            {secondRow.map((product, idx) => (
              <ProductCard
                product={product}
                translate={translateXReverse}
                key={`${product.title}-${idx}`}
              />
            ))}
          </motion.div>

          {/* Baris 3: Geser ke Kanan */}
          <motion.div className="flex flex-row-reverse space-x-reverse space-x-4 sm:space-x-6 md:space-x-8">
            {thirdRow.map((product, idx) => (
              <ProductCard
                product={product}
                translate={translateX}
                key={`${product.title}-${idx}`}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Catatan Privasi di Bagian Bawah */}
      <div className="px-4 py-5 sm:px-8 lg:px-14 bg-white border-t border-[#E2E2DC]">
        <div className="rounded-xl border border-zinc-200 bg-[#FBFBFA] p-3.5 sm:p-4 text-xs sm:text-sm leading-relaxed text-zinc-600 shadow-xs flex items-start gap-2.5">
          <span className="text-base text-emerald-700 font-bold shrink-0">ℹ</span>
          <div>
            <strong className="text-[#141416]">Catatan Privasi:</strong> Data nama orang dan nominal angka yang ditampilkan pada video demo menggunakan data contoh (dummy) demi melindungi kerahasiaan operasional klien kami.
          </div>
        </div>
      </div>
    </section>
  );
};

export const ProductCard = ({
  product,
  translate,
}: {
  product: HeroParallaxProduct;
  translate: MotionValue<number>;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      key={product.title}
      className="group/product h-56 sm:h-64 md:h-76 w-[17rem] sm:w-[21rem] md:w-[25rem] relative flex-shrink-0 rounded-2xl overflow-hidden border border-[#E2E2DC] bg-white shadow-md transition-shadow hover:shadow-2xl"
    >
      <a
        href={product.link}
        className="block h-full w-full relative"
      >
        <img
          src={product.thumbnail}
          height={500}
          width={600}
          className="object-cover object-top absolute h-full w-full inset-0 transition-transform duration-500 group-hover/product:scale-105"
          alt={product.title}
          loading="lazy"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>

        {/* Text Card Content */}
        <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-4 md:p-5 flex flex-col justify-end text-white">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="px-2 py-0.5 rounded bg-emerald-600/90 backdrop-blur-xs text-[10px] font-bold text-white uppercase tracking-wider">
              Sistem Aktif
            </span>
          </div>
          <h3 className="text-xs sm:text-sm md:text-base font-extrabold text-white leading-snug drop-shadow-sm group-hover/product:text-emerald-300 transition-colors line-clamp-2">
            {product.title}
          </h3>
          <div className="mt-1.5 flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-zinc-300 group-hover/product:text-white transition-colors">
            <span>Buka Detail &amp; Video</span>
            <span className="transition-transform group-hover/product:translate-x-1">→</span>
          </div>
        </div>
      </a>
    </motion.div>
  );
};
