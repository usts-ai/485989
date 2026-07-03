import React from 'react';
import { motion } from 'framer-motion';
import { processSteps } from '../data/mockData';

const ProcessFlow: React.FC = () => {
  return (
    <section id="processus" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#00AEEF] text-sm font-semibold uppercase tracking-wider">
              Flux de travail
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#002D62] mt-4 mb-6">
              Un processus éprouvé en 4 étapes
            </h2>
            <p className="text-[#333333]/70 text-lg mb-8 leading-relaxed">
              Chaque phase de la migration est documentée, testée et validée
              avant de passer à la suivante pour garantir une transition sans risque.
            </p>

            <div className="space-y-6">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#002D62] text-white flex items-center justify-center font-bold text-sm group-hover:bg-[#00AEEF] transition-colors duration-300">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#002D62] text-lg mb-1">{step.title}</h3>
                    <p className="text-[#333333]/60 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#002D62]/20">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
                alt="Équipe de développement web"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/80 via-transparent to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-6 left-6 right-6 p-4 sm:p-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-white text-sm font-medium">Migration en cours</span>
                </div>
                <div className="flex justify-between text-white/80 text-xs sm:text-sm">
                  <span>Joomla 3 → 4</span>
                  <span className="text-[#00AEEF] font-semibold">72% complété</span>
                </div>
                <div className="mt-2 h-1.5 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#00AEEF] rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '72%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.8 }}
                  />
                </div>
              </motion.div>
            </div>

            <motion.div
              className="absolute -top-4 -right-4 w-24 h-24 bg-[#00AEEF]/20 rounded-full blur-2xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProcessFlow;
