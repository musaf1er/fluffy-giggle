'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Heading, Text } from '@/components/ui/Typography';
import { SKILLS } from '@/constants/portfolio';
import { containerVariant, slideUpVariant } from '@/animations/variants';

export const SkillsSection = () => {
  const categories = [
    { name: 'Frontend', key: 'frontend' },
    { name: 'Backend', key: 'backend' },
    { name: 'Tools', key: 'tools' },
    { name: 'Soft Skills', key: 'soft-skills' },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-neutral-50 dark:bg-neutral-900">
      <Container>
        {/* Header */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-2xl mb-12 md:mb-16 text-center mx-auto"
        >
          <motion.div variants={slideUpVariant}>
            <Heading as="h2" className="text-4xl md:text-5xl mb-4">
              Skills & Expertise
            </Heading>
          </motion.div>
          <motion.div variants={slideUpVariant}>
            <Text muted>
              A comprehensive toolkit of technologies and skills developed through years of professional experience
            </Text>
          </motion.div>
        </motion.div>

        {/* Skills by Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {categories.map((category, idx) => {
            const categorySkills = SKILLS.filter((s) => s.category === category.key);

            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-6">
                    {category.name}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {categorySkills.map((skill) => (
                      <motion.div
                        key={skill.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-xl hover:bg-sage-50 dark:hover:bg-sage-900/20 transition-colors duration-300 group"
                      >
                        <h4 className="font-semibold text-neutral-900 dark:text-neutral-50 mb-1 group-hover:text-sage-600 dark:group-hover:text-sage-400 transition-colors">
                          {skill.name}
                        </h4>
                        <div className="flex gap-1">
                          {Array.from({ length: 3 }).map((_, i) => (
                            <div
                              key={i}
                              className={
                                skill.proficiency === 'expert'
                                  ? 'w-2 h-2 rounded-full bg-sage-600'
                                  : skill.proficiency === 'intermediate'
                                  ? i < 2
                                    ? 'w-2 h-2 rounded-full bg-sage-600'
                                    : 'w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-600'
                                  : i < 1
                                  ? 'w-2 h-2 rounded-full bg-sage-600'
                                  : 'w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-600'
                              }
                            />
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
