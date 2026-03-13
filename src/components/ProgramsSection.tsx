import { motion } from "framer-motion";
import { Flame, Dumbbell, Sparkles, Wifi } from "lucide-react";

const programs = [
  {
    icon: Flame,
    title: "Fat Loss Program",
    desc: "Burn fat, improve stamina, and reshape your body with high-intensity training.",
  },
  {
    icon: Dumbbell,
    title: "Muscle Building",
    desc: "Structured strength training for real, sustainable muscle growth.",
  },
  {
    icon: Sparkles,
    title: "Beginner Transformation",
    desc: "Perfect for people starting their fitness journey guided every step.",
  },
  {
    icon: Wifi,
    title: "Online Coaching",
    desc: "Personalized workout and diet plans from anywhere in the world.",
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">What We Offer</p>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-foreground">
            Training <span className="text-primary">Programs</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group bg-card border border-border rounded-xl p-8 hover:border-primary/60 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-primary/10 rounded-lg p-4 w-fit mb-6 group-hover:bg-primary/20 transition-colors">
                <program.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-display text-xl uppercase text-foreground mb-3">{program.title}</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">{program.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
