import React from 'react';
import { motion } from 'framer-motion';
import { migrationSteps } from '../data/mockData';

const statusColors = {
  completed: 'bg-emerald-500',
  active: 'bg-[#00AEEF]',
  upcoming: 'bg-white/20',
};

const statusLabels = {
  completed: 'Terminé',
  active: 'En cours',
  upcoming: 'À venir',
};

const MigrationRoadmap: React.FC = () => {
  return (
    <section id="migration" className="py-20 md:py-32 bg-[#F5F7FA] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00AEEF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#002D62]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00AEEF] text-sm font-semibold uppercase tracking-wider">
            Roadmap de migration
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mt-4">
            De Joomla 3 à Joomla 6
          </h2>
          <p className="text-[#333333]/70 mt-4 max-w-2xl mx-auto text-lg">
            Un parcours structuré en quatre étapes pour garantir une transition sans rupture
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-[#002D62]/10 -translate-y-1/2" />
          <motion.div
            className="hidden md:block absolute top-1/2 left-0 h-1 bg-gradient-to-r from-emerald-500 via-[#00AEEF] to-[#002D62]/20 -translate-y-1/2 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 0.55 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ width: '100%' }}
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4">
            {migrationSteps.map((step, i) => (
              <motion.div
                key={step.version}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="relative"
              >
                <div
                  className={`bg-white rounded-2xl p-6 shadow-lg shadow-[#002D62]/5 border-2 transition-all duration-300 ${
                    step.status === 'active'
                      ? 'border-[#00AEEF] shadow-[#00AEEF]/20'
                      : 'border-transparent hover:border-[#00AEEF]/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-[#002D62]">{step.version}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${statusColors[step.status]}`}
                    >
                      {statusLabels[step.status]}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#333333] mb-2">{step.title}</h3>
                  <p className="text-[#333333]/60 text-sm mb-4 leading-relaxed">{step.description}</p>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-[#333333]/50">
                      <span>Progression</span>
                      <span>{step.progress}%</span>
                    </div>
                    <div className="h-2 bg-[#002D62]/10 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          step.status === 'completed'
                            ? 'bg-emerald-500'
                            : step.status === 'active'
                            ? 'bg-[#00AEEF]'
                            : 'bg-[#002D62]/30'
                        }`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${step.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                      />
                    </div>
                  </div>
                </div>

                <div
                  className={`hidden md:flex absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-4 border-[#F5F7FA] ${statusColors[step.status]}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MigrationRoadmap;
