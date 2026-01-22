import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '../lib/utils';

const coaches = [
  {
    name: 'Marcus Chen',
    role: 'Head Coach & Founder',
    specialty: 'Strength & Conditioning',
    bio: '15+ years of experience. Former collegiate athlete turned elite trainer. Believes everyone has untapped potential.',
    certifications: ['CSCS', 'USAW', 'Precision Nutrition'],
    image: null, // Placeholder
    accent: 'from-grit-orange to-grit-red',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Lead Performance Coach',
    specialty: 'Olympic Lifting',
    bio: 'National-level competitor with a passion for teaching proper form. Specializes in power development and athletic performance.',
    certifications: ['USAW-L2', 'CF-L3', 'FMS'],
    image: null,
    accent: 'from-grit-red to-grit-rust',
  },
  {
    name: 'David Okonkwo',
    role: 'Conditioning Specialist',
    specialty: 'HIIT & Endurance',
    bio: 'Former semi-pro soccer player. Expert at building cardiovascular capacity and mental toughness through high-intensity training.',
    certifications: ['NASM-CPT', 'Kettlebell Athletics', 'TRX'],
    image: null,
    accent: 'from-grit-ember to-grit-orange',
  },
  {
    name: 'Elena Vasquez',
    role: 'Movement Coach',
    specialty: 'Mobility & Recovery',
    bio: 'Physical therapist background. Focuses on injury prevention, movement quality, and helping athletes train pain-free.',
    certifications: ['DPT', 'FRC', 'DNS'],
    image: null,
    accent: 'from-grit-rust to-grit-red',
  },
  {
    name: 'Jake Thompson',
    role: 'Strength Coach',
    specialty: 'Powerlifting',
    bio: 'Competitive powerlifter with multiple state records. Known for his methodical approach to building raw strength.',
    certifications: ['USAPL', 'Westside Barbell', 'RKC'],
    image: null,
    accent: 'from-grit-orange to-grit-ember',
  },
  {
    name: 'Aisha Rahman',
    role: 'Nutrition Coach',
    specialty: 'Sports Nutrition',
    bio: 'Registered dietitian specializing in performance nutrition. Helps members fuel their training and reach body composition goals.',
    certifications: ['RD', 'CISSN', 'Precision Nutrition L2'],
    image: null,
    accent: 'from-grit-red to-grit-orange',
  },
];

function CoachCard({
  coach,
  index,
}: {
  coach: (typeof coaches)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="relative bg-charcoal-800 rounded-2xl overflow-hidden border border-charcoal-700 hover:border-charcoal-600 transition-colors">
        {/* Image Placeholder */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <div
            className={cn(
              'absolute inset-0 bg-gradient-to-br opacity-80',
              coach.accent
            )}
          />
          <div className="absolute inset-0 bg-charcoal-900/40" />

          {/* Placeholder Avatar */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-charcoal-700 border-2 border-charcoal-600 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-steel-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          </div>

          {/* Overlay on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-charcoal-900/90 p-6 flex flex-col justify-end"
          >
            <p className="text-steel-300 text-sm leading-relaxed mb-4">
              {coach.bio}
            </p>
            <div className="flex flex-wrap gap-2">
              {coach.certifications.map((cert) => (
                <span
                  key={cert}
                  className="px-2 py-1 bg-charcoal-700 rounded text-xs text-steel-400"
                >
                  {cert}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-6">
          <h3 className="font-display text-xl font-bold mb-1">{coach.name}</h3>
          <p className="text-grit-orange text-sm font-medium mb-2">
            {coach.role}
          </p>
          <p className="text-steel-500 text-sm">{coach.specialty}</p>
        </div>

        {/* Bottom gradient line */}
        <div
          className={cn(
            'absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity',
            coach.accent
          )}
        />
      </div>
    </motion.div>
  );
}

export function Coaches() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="coaches" className="relative py-24 md:py-32 bg-charcoal-800/30">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-grit-orange/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-grit-red/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-grit-orange/10 border border-grit-orange/20 rounded-full text-sm text-grit-orange font-medium mb-4">
            Meet the Team
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Expert <span className="text-gradient">Coaches</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-steel-400">
            Our coaches aren't just certified—they're passionate athletes and mentors
            dedicated to helping you reach your full potential.
          </p>
        </motion.div>

        {/* Coaches Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coaches.map((coach, index) => (
            <CoachCard key={coach.name} coach={coach} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-steel-400 mb-6">
            Want to train with our expert coaches?
          </p>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal-700 border border-charcoal-600 rounded-lg text-white font-medium hover:bg-charcoal-600 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book a Free Consultation
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
