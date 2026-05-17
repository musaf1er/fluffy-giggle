'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Heading, Text } from '@/components/ui/Typography';
import { containerVariant, slideUpVariant } from '@/animations/variants';

export const AboutSection = () => {
  return (
    <section className="py-16 md:py-24 lg:py-32">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-800 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1507238691154-53e12f0e3da0?w=500&h=500&fit=crop"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-8 -right-8 w-32 h-32 border-2 border-sage-200 dark:border-sage-800 rounded-full opacity-20"
              />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={slideUpVariant} className="mb-6">
              <span className="text-sm font-semibold text-sage-600 dark:text-sage-400">
                ABOUT ME
              </span>
              <Heading as="h2" className="text-4xl md:text-5xl mt-2">
                Crafting Digital <GradientText>Excellence</GradientText>
              </Heading>
            </motion.div>

            <motion.div variants={slideUpVariant} className="mb-8 space-y-4">
              <Text muted>
                I'm a full-stack engineer and UI/UX designer passionate about building elegant, performant, and user-centric digital experiences. With over 5 years of professional experience, I've worked with startups and established companies to create innovative solutions.
              </Text>
              <Text muted>
                My approach combines technical excellence with thoughtful design, ensuring that every product not only works beautifully but also solves real problems for users. I'm obsessed with clean code, smooth animations, and accessible design.
              </Text>
              <Text muted>
                When I'm not designing or coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
              </Text>
            </motion.div>

            {/* Highlights */}
            <motion.div
              variants={containerVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4 mb-8"
            >
              {[
                { number: '5+', label: 'Years Experience' },
                { number: '20+', label: 'Projects Completed' },
                { number: '15+', label: 'Happy Clients' },
                { number: '100%', label: 'Dedication' },
              ].map((stat, index) => (
                <motion.div key={index} variants={slideUpVariant}>
                  <Card className="text-center">
                    <p className="text-3xl font-bold text-sage-600 dark:text-sage-400 mb-1">
                      {stat.number}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {stat.label}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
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
