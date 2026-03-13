import { motion } from "framer-motion";
import { Dumbbell, Award, Users, ImagePlus } from "lucide-react";
import D from "@/assets/Coach D.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Trainer Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 aspect-[3/4] bg-secondary/30 flex items-center justify-center group">
              {/* Replace this div with: <img src="trainer-photo.jpg" alt="Coach Duleshar Takri" className="w-full h-full object-cover" /> */}
              <img
                src={D}
                alt="Coach D"
                className="w-full h-full object-cover"
              />

              {/* Accent corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10" />
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-primary/10" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 md:right-4 bg-primary text-primary-foreground rounded-xl px-5 py-3 shadow-lg">
              <p className="font-display text-2xl uppercase">100+</p>
              <p className="font-body text-xs">Clients Trained</p>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
              About
            </p>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-foreground mb-6">
              Meet Coach <span className="text-primary">D</span>
            </h2>
            <p className="font-body text-muted-foreground text-lg leading-relaxed mb-6">
              Duleshar Takri believes fitness is more than workouts it's
              discipline, confidence, and self-respect. With personalized
              training plans and continuous guidance, Coach D helps clients
              build strength, lose fat, and unlock their true potential.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Whether you're a complete beginner or a seasoned athlete, Coach D
              meets you where you are and pushes you beyond what you thought was
              possible. No shortcuts. No gimmicks. Just results.
            </p>

            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  icon: Dumbbell,
                  title: "Expert Training",
                  desc: "Science-based programs tailored to your goals",
                },
                {
                  icon: Award,
                  title: "Proven Results",
                  desc: "100+ clients transformed and counting",
                },
                {
                  icon: Users,
                  title: "For Everyone",
                  desc: "All fitness levels, all genders, all ages",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 bg-secondary/50 rounded-lg p-5 border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="bg-primary/10 rounded-lg p-3">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg uppercase text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="font-body text-muted-foreground text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
