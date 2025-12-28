import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="relative py-16 sm:py-24 md:py-32 overflow-hidden bg-background">
      {/* Background decorations - smaller on mobile */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-1/2 -right-1/4 w-[400px] sm:w-[600px] md:w-[800px] h-[400px] sm:h-[600px] md:h-[800px] rounded-full bg-primary/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute -bottom-1/2 -left-1/4 w-[300px] sm:w-[400px] md:w-[600px] h-[300px] sm:h-[400px] md:h-[600px] rounded-full bg-accent/5 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: 4,
          }}
        />
      </div>

      <div className="container relative z-10 px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold mb-4 sm:mb-6 md:mb-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Ready to Make
            <br />
            <span className="text-gradient-ocean">Every Drop Count?</span>
          </motion.h2>

          <motion.p
            className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8 md:mb-12 max-w-xl sm:max-w-2xl mx-auto px-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Join thousands of conscious consumers who've made the switch to Zero
            Drop. Your journey to sustainable hydration starts here.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button
              variant="hero"
              size="lg"
              className="sm:size-xl animate-pulse-glow"
            >
              Start Shopping
            </Button>
            <Button variant="glass" size="lg" className="sm:size-xl">
              Subscribe & Save 20%
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            className="mt-8 sm:mt-12 md:mt-16 grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 text-muted-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg sm:text-xl md:text-2xl">🚚</span>
              <span className="text-xs sm:text-sm font-medium">
                Free Shipping
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg sm:text-xl md:text-2xl">♻️</span>
              <span className="text-xs sm:text-sm font-medium">
                100% Recyclable
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg sm:text-xl md:text-2xl">💚</span>
              <span className="text-xs sm:text-sm font-medium">
                Carbon Neutral
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg sm:text-xl md:text-2xl">⭐</span>
              <span className="text-xs sm:text-sm font-medium">
                5-Star Reviews
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
