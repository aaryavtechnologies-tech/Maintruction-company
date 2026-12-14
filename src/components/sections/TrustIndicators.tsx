"use client";

import { motion } from "framer-motion";
import { Users, CheckCircle, Trophy, HardHat } from "lucide-react";
import { useEffect, useState } from "react";

const stats = [
  { id: 1, name: 'Years Experience', value: 15, icon: Trophy, suffix: '+' },
  { id: 2, name: 'Happy Customers', value: 5000, icon: Users, suffix: '+' },
  { id: 3, name: 'Projects Completed', value: 7500, icon: CheckCircle, suffix: '+' },
  { id: 4, name: 'Expert Team', value: 50, icon: HardHat, suffix: '+' },
];

function Counter({ end, suffix }: { end: number, suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start > end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return <span>{count}{suffix}</span>;
}

export function TrustIndicators() {
  return (
    <section className="py-16 bg-white relative -mt-10 z-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="bg-primary/10 text-primary p-4 rounded-xl mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon size={32} />
                </div>
                <div className="text-3xl lg:text-4xl font-bold font-heading text-foreground mb-2">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm lg:text-base text-muted-foreground font-medium">
                  {stat.name}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
