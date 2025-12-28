import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import heroBottle from "@/assets/hero-bottle.png";
import waterCan from "@/assets/water-can.png";

const products = [
  {
    id: 1,
    name: "Classic Pure",
    description: "Our signature 750ml bottle, perfect for everyday hydration.",
    price: "$49",
    image: heroBottle,
    color: "from-primary/20 to-accent/20",
  },
  {
    id: 2,
    name: "Sparkling Wave",
    description: "Premium sparkling water in recyclable aluminum cans.",
    price: "$24/12pk",
    image: waterCan,
    color: "from-accent/20 to-ocean-light/20",
  },
  {
    id: 3,
    name: "Active Sport",
    description: "Lightweight 500ml design for the active lifestyle.",
    price: "$39",
    image: heroBottle,
    color: "from-ocean-mid/20 to-primary/20",
  },
];

const ProductsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      ref={ref}
      className="relative py-16 sm:py-24 md:py-32 overflow-hidden"
    >
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 bg-gradient-ocean opacity-5"
        style={{ y: backgroundY }}
      />

      <div className="container relative z-10">
        <motion.div
          className="text-center mb-10 sm:mb-16 md:mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            Our Products
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6">
            Choose Your
            <span className="text-gradient-ocean"> Hydration</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl sm:max-w-2xl mx-auto px-4">
            From reusable bottles to premium canned water, find your perfect
            match.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="group relative"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
            >
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500">
                {/* Product image container */}
                <div
                  className={`relative h-48 sm:h-56 md:h-64 lg:h-80 bg-gradient-to-br ${product.color} flex items-center justify-center overflow-hidden`}
                >
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-24 sm:w-32 md:w-40 h-auto object-contain z-10"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.5 }}
                    animate={{
                      y: [0, -10, 0],
                    }}
                    style={{
                      animationDuration: "4s",
                    }}
                  />

                  {/* Ripple effect */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 sm:w-24 md:w-32 h-20 sm:h-24 md:h-32 rounded-full bg-primary/10 animate-ripple" />
                  </div>
                </div>

                {/* Product info */}
                <div className="p-4 sm:p-5 md:p-6">
                  <div className="flex justify-between items-start mb-2 sm:mb-3">
                    <h3 className="text-base sm:text-lg md:text-xl font-display font-semibold text-foreground">
                      {product.name}
                    </h3>
                    <span className="text-sm sm:text-base md:text-lg font-bold text-primary">
                      {product.price}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
                    {product.description}
                  </p>

                  <Button
                    variant="outline"
                    className="w-full group-hover:variant-hero transition-all duration-300 text-sm sm:text-base"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-10 sm:mt-12 md:mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Button variant="hero" size="lg" className="sm:size-xl">
            View All Products
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
