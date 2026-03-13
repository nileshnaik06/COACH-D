import { motion } from "framer-motion";

const MotivationSection = () => {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      {/* Accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase text-foreground leading-[1] mb-8"
        >
          Your Only Competition Is
          <br />
          <span className="text-primary">Who You Were Yesterday.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-body text-lg md:text-xl text-muted-foreground max-w-xl mx-auto"
        >
          Consistency beats motivation. Show up, train hard, and become unstoppable.
        </motion.p>
      </div>
    </section>
  );
};

export default MotivationSection;
