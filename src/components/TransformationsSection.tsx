import { motion } from "framer-motion";
import { ImagePlus, ArrowRight } from "lucide-react";

import lossA from "@/assets/lossafter.jpg";
import lossB from "@/assets/lossbefore.jpg";
import musA from "@/assets/muscleafter.jpg";
import musB from "@/assets/musclebef.jpg";
import fullB from "@/assets/fullbef.jpeg";
import fullA from "@/assets/fullaft.jpeg";

const transformations = [
  {
    name: "Client 1",
    duration: "1.5 months",
    program: "Fat Loss",
    bef: lossB,
    aft: lossA,
  },
  {
    name: "Client 2",
    duration: "3 Months",
    program: "Muscle Building",
    bef: musB,
    aft: musA,
  },
  {
    name: "Client 3",
    duration: "6 Months",
    program: "Complete Transformation",
    bef: fullB,
    aft: fullA,
  },
];

const TransformationsSection = () => {
  return (
    <section id="transformations" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
            Results
          </p>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-foreground mb-4">
            Client <span className="text-primary">Transformations</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Real people, real results. See what's possible with dedication and
            the right coaching.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {transformations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-colors group"
            >
              {/* Before / After image area */}
              <div className="grid grid-cols-2 aspect-[2/1.4]">
                <div className="bg-secondary/40 flex flex-col items-center justify-center gap-2 border-r border-border relative">
                  <img
                    src={item.bef}
                    alt="Coach D"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-secondary/40 flex flex-col items-center justify-center gap-2 relative">
                  <img
                    src={item.aft}
                    alt="Coach D"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Arrow overlay in center */}
              <div className="relative -mt-5 flex justify-center">
                <div className="bg-primary rounded-full p-2 shadow-lg">
                  <ArrowRight size={16} className="text-primary-foreground" />
                </div>
              </div>

              {/* Info */}
              <div className="p-6 pt-3 text-center">
                <h3 className="font-display text-lg uppercase text-foreground mb-1">
                  {item.name}
                </h3>
                <p className="font-body text-primary text-sm font-semibold mb-1">
                  {item.program}
                </p>
                <p className="font-body text-muted-foreground text-xs">
                  {item.duration} Journey
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-body text-muted-foreground/60 text-sm mt-10"
        >
          Upload real before & after photos to replace these placeholders
        </motion.p> */}
      </div>
    </section>
  );
};

export default TransformationsSection;
