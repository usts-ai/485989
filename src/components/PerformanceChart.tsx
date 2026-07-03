import React from 'react';
import { motion } from 'framer-motion';
import { performanceData } from '../data/mockData';

const colors = {
  j3: '#333333',
  j4: '#002D62',
  j5: '#00AEEF',
  j6: '#2E7D32',
};

const labels = {
  j3: 'Joomla 3',
  j4: 'Joomla 4',
  j5: 'Joomla 5',
  j6: 'Joomla 6',
};

const PerformanceChart: React.FC = () => {
  const maxValue = 100;

  return (
    <section id="performance" className="py-20 md:py-32 bg-[#F5F7FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-[#00AEEF] text-sm font-semibold uppercase tracking-wider">
            Indicateurs de performance
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#002D62] mt-4">
            Évolution des scores Lighthouse
          </h2>
          <p className="text-[#333333]/70 mt-4 max-w-2xl mx-auto">
            Progression mesurée à chaque étape de la migration
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-4 sm:p-8 shadow-xl shadow-[#002D62]/5 border border-[#002D62]/5"
        >
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-8">
            {(Object.keys(colors) as Array<keyof typeof colors>).map((key) => (
              <div key={key} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[key] }} />
                <span className="text-sm text-[#333333]/70">{labels[key]}</span>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto -mx-2 px-2">
            <div className="min-w-[500px]">
              <div className="flex items-end justify-between gap-2 sm:gap-4 h-48 sm:h-64">
                {performanceData.map((month, monthIndex) => (
                  <div key={month.label} className="flex-1 flex flex-col items-center gap-1">
                    <div className="flex items-end gap-0.5 sm:gap-1 h-40 sm:h-56 w-full justify-center">
                      {(Object.keys(colors) as Array<keyof typeof colors>).map((key, barIndex) => (
                        <motion.div
                          key={key}
                          className="w-2 sm:w-4 rounded-t-md relative group cursor-pointer"
                          style={{ backgroundColor: colors[key] }}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${(month[key] / maxValue) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.8,
                            delay: monthIndex * 0.1 + barIndex * 0.05,
                            ease: 'easeOut',
                          }}
                          whileHover={{ opacity: 0.8, scaleY: 1.05 }}
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#002D62] text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none">
                            {month[key]}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    <span className="text-xs text-[#333333]/50 font-medium mt-2">{month.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-[#002D62]/10">
            {(Object.keys(colors) as Array<keyof typeof colors>).map((key, i) => {
              const latest = performanceData[performanceData.length - 1][key];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="text-center p-4 rounded-xl bg-[#F5F7FA]"
                >
                  <div className="text-2xl sm:text-3xl font-bold" style={{ color: colors[key] }}>
                    {latest}
                  </div>
                  <div className="text-xs text-[#333333]/50 mt-1">{labels[key]}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PerformanceChart;
