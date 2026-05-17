'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, Mail, Linkedin, Twitter } from 'lucide-react';
import { Container } from '@/components/ui/Section';
import { cn } from '@/lib/utils';
import { PORTFOLIO_OWNER } from '@/constants/portfolio';

export const Footer = () => {
  const year = new Date().getFullYear();
  const socialIcons: Record<string, any> = {
    github: Github,
    mail: Mail,
    linkedin: Linkedin,
    twitter: Twitter,
  };

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com', icon: 'github' },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { name: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { name: 'Email', href: 'mailto:hello@example.com', icon: 'mail' },
  ];

  return (
    <footer className="bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-50 mb-2">
              {PORTFOLIO_OWNER}
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm">
              Premium portfolio built with Next.js, Tailwind CSS, and Framer Motion
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-sage-600 dark:hover:text-sage-400 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = socialIcons[link.icon];
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-sage-100 dark:hover:bg-sage-900 hover:text-sage-600 dark:hover:text-sage-400 transition-colors"
                    aria-label={link.name}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-neutral-200 dark:bg-neutral-800 mb-8" />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            © {year} {PORTFOLIO_OWNER}. All rights reserved.
          </p>
        </motion.div>
      </Container>
    </footer>
  );
};
