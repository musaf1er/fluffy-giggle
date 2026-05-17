'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Heading, Text } from '@/components/ui/Typography';
import { EXPERIENCE } from '@/constants/portfolio';
import { containerVariant, slideUpVariant } from '@/animations/variants';

export const ExperienceSection = () => {
  return (
    <section className="py-16 md:py-24 lg:py-32">
      <Container>
        {/* Header */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-2xl mb-12 md:mb-16"
        >
          <motion.div variants={slideUpVariant}>
            <Heading as="h2" className="text-4xl md:text-5xl">
              Professional <GradientText>Experience</GradientText>
            </Heading>
          </motion.div>
          <motion.div variants={slideUpVariant} className="mt-4">
            <Text muted>
              My journey in building scalable, elegant, and impactful digital products
            </Text>
          </motion.div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6 md:space-y-8"
        >
          {EXPERIENCE.map((exp, index) => (
            <motion.div key={exp.id} variants={slideUpVariant} className="relative">
              {/* Timeline Dot */}
              <div className="absolute left-0 top-0 md:left-1/2 md:transform md:-translate-x-1/2">
                <div className="w-4 h-4 rounded-full bg-sage-600 dark:bg-sage-400 ring-4 ring-white dark:ring-neutral-950" />
              </div>

              {/* Content */}
              <div className={cn(
                'pl-12 md:pl-0 md:w-1/2',
                index % 2 === 0 ? 'md:ml-0 md:pr-12 md:text-right' : 'md:ml-1/2 md:pl-12'
              )}>
                <Card>
                  <div className="flex flex-col gap-2 mb-4">
                    <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
                      {exp.position}
                    </h3>
                    <p className="text-lg font-semibold text-sage-600 dark:text-sage-400">
                      {exp.company}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {exp.startDate} {!exp.current && `- ${exp.endDate}`}
                      {exp.current && '- Present'}
                    </p>
                  </div>

                  <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                    {exp.description}
                  </p>

                  {exp.achievements.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 mb-3">
                        Key Achievements
                      </p>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-sm text-neutral-600 dark:text-neutral-400 flex items-start">
                            <span className="text-sage-600 dark:text-sage-400 mr-3">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-sage-100 dark:bg-sage-900 text-sage-700 dark:text-sage-300 text-xs font-semibold rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

function GradientText({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-sage-600 to-sage-500 dark:from-sage-400 dark:to-sage-300 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}
