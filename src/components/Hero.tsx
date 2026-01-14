import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import canLemon from '@/assets/can-lemon.png';
import canOrange from '@/assets/can-orange.png';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Background Typography */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <h1 className="text-editorial-huge text-foreground/[0.04] whitespace-nowrap">
          LEMON
        </h1>
      </motion.div>

      {/* Content Container */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen py-32">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="badge-organic mb-6 inline-block">
                <span className="w-2 h-2 rounded-full bg-primary" />
                100% Organic
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-editorial-display mb-6"
            >
              Nature's Finest,
              <br />
              <span className="text-primary">Cold-Pressed</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground max-w-md mb-10 leading-relaxed"
            >
              Pure, handcrafted beverages made with organic citrus fruits. 
              No added sugars, no preservatives — just nature at its best.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <a href="#products" className="btn-pill-hero group">
                Explore Flavors
                <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#story" className="btn-pill-outline">
                Our Story
              </a>
            </motion.div>
          </div>

          {/* Right Content - Floating Cans */}
          <div className="order-1 lg:order-2 relative h-[400px] md:h-[500px] lg:h-[600px]">
            {/* First Can */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: -5 }}
              transition={{ duration: 1, delay: 0.4, type: 'spring' }}
              className="absolute left-[10%] top-[15%] w-[45%] md:w-[40%]"
            >
              <motion.img
                src={canLemon}
                alt="Lemon Beverage"
                className="w-full h-auto drop-shadow-2xl"
                animate={{
                  y: [0, -20, 0],
                  rotate: [-5, 3, -5],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.2))',
                }}
              />
            </motion.div>

            {/* Second Can */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
              animate={{ opacity: 1, scale: 1, rotate: 8 }}
              transition={{ duration: 1, delay: 0.6, type: 'spring' }}
              className="absolute right-[5%] top-[25%] w-[45%] md:w-[40%]"
            >
              <motion.img
                src={canOrange}
                alt="Orange Beverage"
                className="w-full h-auto drop-shadow-2xl"
                animate={{
                  y: [-10, 10, -10],
                  rotate: [8, -2, 8],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1,
                }}
                style={{
                  filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.2))',
                }}
              />
            </motion.div>

            {/* Decorative Elements */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 1, delay: 1 }}
              className="absolute bottom-[10%] left-[20%] w-24 h-24 rounded-full bg-lemon-bg blur-3xl"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="absolute top-[20%] right-[15%] w-32 h-32 rounded-full bg-orange-bg blur-3xl"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="scroll-indicator" />
      </motion.div>
    </section>
  );
};

export default Hero;
