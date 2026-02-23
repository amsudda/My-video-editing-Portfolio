import { motion } from 'framer-motion';
import { Mail, Facebook, Instagram, MessageCircle } from 'lucide-react';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:induwaraudula123@gmail.com',
  },
  {
    icon: Facebook,
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=100091478920361',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://www.instagram.com/imsudda/',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    href: 'https://wa.link/gyfya4',
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="section-padding">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-6">
              Let's Work Together
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-16">
              Have a project in mind? Let's talk.
            </p>
          </motion.div>

          {/* Contact Icons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-4 md:gap-6"
          >
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -4 }}
                className="group relative"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-secondary border border-border flex items-center justify-center transition-all group-hover:border-primary/50 group-hover:bg-primary/10">
                  <link.icon className="w-6 h-6 md:w-7 md:h-7 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                
                {/* Label tooltip */}
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {link.label}
                </span>
              </motion.a>
            ))}
          </motion.div>

          {/* Email CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-20"
          >
            <a
              href="https://wa.link/gyfya4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all hover:scale-105"
            >
              <Mail className="w-5 h-5" />
              Send a DM
            </a>
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-24 pt-8 border-t border-border"
          >
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Induwara. All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
