import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Ajinkya", text: "Training with Coach D changed my lifestyle completely. I've never felt stronger." },
  { name: "Parveen", text: "I lost 8kg in 3 months and gained so much confidence. Best decision ever!" },
  { name: "Lingesh", text: "The workouts are challenging but extremely effective. Coach D knows his stuff." },
  { name: "Jasmin", text: "Best trainer for both beginners and serious athletes. Highly recommend!" },
  { name: "Nikhil", text: "I went from zero fitness to running 5K in 2 months. Coach D made it possible." },
  { name: "Divya Lingesh", text: "The online coaching is incredible. Feels like having a personal trainer by your side." },
];

const ReviewsSection = () => {
  const doubled = [...reviews, ...reviews];

  return (
    <section id="reviews" className="py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-foreground">
            What Clients <span className="text-primary">Say</span>
          </h2>
        </motion.div>
      </div>

      {/* Infinite scroll */}
      <div className="relative">
        <div className="flex gap-6 animate-slide-left" style={{ width: "max-content" }}>
          {doubled.map((review, i) => (
            <div
              key={i}
              className="bg-secondary/50 border border-border rounded-xl p-8 w-[350px] shrink-0 hover:border-primary/40 transition-colors"
            >
              <Quote className="text-primary mb-4" size={32} />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="text-primary fill-primary" size={16} />
                ))}
              </div>
              <p className="font-body text-foreground leading-relaxed mb-6">"{review.text}"</p>
              <p className="font-display text-sm uppercase tracking-wider text-muted-foreground">— {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
