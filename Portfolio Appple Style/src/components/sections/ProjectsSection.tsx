'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Section';
import { Card, CardGrid } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Heading, Text } from '@/components/ui/Typography';
import { PROJECTS } from '@/constants/portfolio';
import { containerVariant, slideUpVariant } from '@/animations/variants';

export const ProjectsSection = () => {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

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
              Featured <GradientText>Projects</GradientText>
            </Heading>
          </motion.div>
          <motion.div variants={slideUpVariant} className="mt-4">
            <Text muted>
              Explore my latest work spanning full-stack development, design systems, and innovative solutions
            </Text>
          </motion.div>
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12 md:mb-16"
        >
          {featuredProjects.map((project, index) => (
            <motion.div key={project.id} variants={slideUpVariant} className={index > 0 ? 'mt-8' : ''}>
              <Card className="group overflow-hidden">
                <div className="md:flex gap-8">
                  {/* Image */}
                  <div className="w-full md:w-1/2 mb-6 md:mb-0">
                    <div className="relative h-64 md:h-full bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-800 rounded-2xl overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="w-full md:w-1/2 flex flex-col justify-between">
                    <div>
                      <p className="text-sm font-semibold text-sage-600 dark:text-sage-400 mb-3">
                        {project.year} • {project.role}
                      </p>
                      <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-3">
                        {project.title}
                      </h3>
                      <p className="text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="outline" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-sage-600 dark:text-sage-400 hover:text-sage-700 dark:hover:text-sage-300 transition-colors"
                        >
                          View Live →
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-sage-600 dark:text-sage-400 hover:text-sage-700 dark:hover:text-sage-300 transition-colors"
                        >
                          View Code →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-8"
            >
              Other Projects
            </motion.h3>

            <CardGrid columns={2}>
              {otherProjects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <Card>
                    <div className="h-48 bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-800 rounded-2xl mb-4 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="text-xs font-semibold text-sage-600 dark:text-sage-400 mb-2">
                      {project.year}
                    </p>
                    <h4 className="text-xl font-bold text-neutral-900 dark:text-neutral-50 mb-2">
                      {project.title}
                    </h4>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">
                      {project.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </CardGrid>
          </>
        )}
      </Container>
    </section>
  );
};

interface GradientTextProps {
  children: React.ReactNode;
}

const GradientText = ({ children }: GradientTextProps) => (
  <span className="bg-gradient-to-r from-sage-600 to-sage-500 dark:from-sage-400 dark:to-sage-300 bg-clip-text text-transparent">
    {children}
  </span>
);
