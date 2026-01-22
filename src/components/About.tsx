import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '../lib/utils';

const pillars = [
  {
    title: 'Hard Work',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    description:
      'No shortcuts. No excuses. We believe that consistent effort and dedication are the foundations of lasting transformation.',
    gradient: 'from-grit-orange/20 to-transparent',
    borderColor: 'border-grit-orange/30',
  },
  {
    title: 'Community',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    description:
      'You\'re not just joining a gym—you\'re joining a family. Our members push each other, celebrate victories, and never let anyone fall behind.',
    gradient: 'from-grit-red/20 to-transparent',
    borderColor: 'border-grit-red/30',
  },
  {
    title: 'Health',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    description:
      'We train for life, not just aesthetics. Our programs are designed to build functional strength, improve mobility, and enhance your quality of life.',
    gradient: 'from-grit-ember/20 to-transparent',
    borderColor: 'border-grit-ember/30',
  },
];

const features = [
  {
    title: 'State-of-the-Art Equipment',
    description: 'Top-tier machines, free weights, and functional training zones.',
    icon: '🏋️',
  },
  {
    title: 'Personalized Programming',
    description: 'Every member gets guidance tailored to their goals.',
    icon: '📋',
  },
  {
    title: 'Flexible Hours',
    description: 'Open early, close late. Train on your schedule.',
    icon: '⏰',
  },
  {
    title: 'Recovery Zone',
    description: 'Stretching area, foam rollers, and mobility tools.',
    icon: '🧘',
  },
];

function PillarCard({
  pillar,
  index,
}: {
  pillar: (typeof pillars)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={cn(
        'relative group p-8 rounded-2xl border bg-charcoal-800/50 backdrop-blur-sm overflow-hidden',
        pillar.borderColor
      )}
    >
      {/* Gradient Background */}
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500',
          pillar.gradient
        )}
      />

      {/* Content */}
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl bg-charcoal-700 flex items-center justify-center text-grit-orange mb-6 group-hover:scale-110 transition-transform">
          {pillar.icon}
        </div>
        <h3 className="font-display text-2xl font-bold mb-3">{pillar.title}</h3>
        <p className="text-steel-400 leading-relaxed">{pillar.description}</p>
      </div>

      {/* Decorative corner */}
      <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-tl from-grit-orange/10 to-transparent rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}

function FeatureItem({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex items-start gap-4 p-4 rounded-xl hover:bg-charcoal-800/50 transition-colors"
    >
      <span className="text-2xl">{feature.icon}</span>
      <div>
        <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
        <p className="text-sm text-steel-500">{feature.description}</p>
      </div>
    </motion.div>
  );
}

export function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-64 w-96 h-96 bg-grit-orange/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-grit-red/5 rounded-full blur-3xl" />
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
            Our Philosophy
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            More Than Just a{' '}
            <span className="text-gradient">Gym</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-steel-400">
            Grit Training Co. was built on the belief that fitness should challenge you,
            support you, and ultimately transform you—inside and out.
          </p>
        </motion.div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {pillars.map((pillar, index) => (
            <PillarCard key={pillar.title} pillar={pillar} index={index} />
          ))}
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="bg-charcoal-800/30 border border-charcoal-700 rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-3xl font-bold mb-4">
                Everything You Need to{' '}
                <span className="text-gradient">Succeed</span>
              </h3>
              <p className="text-steel-400 mb-6">
                We've created an environment designed for results. From top-tier
                equipment to expert guidance, we've got you covered.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {features.map((feature, index) => (
                  <FeatureItem key={feature.title} feature={feature} index={index} />
                ))}
              </div>
            </div>

            {/* Visual Element */}
            <div className="relative hidden md:block">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-charcoal-700 to-charcoal-800 border border-charcoal-600 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="w-48 h-48 rounded-full border-2 border-dashed border-grit-orange/30"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-32 h-32 rounded-full border-2 border-dashed border-grit-red/30"
                  />
                  <div className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-grit-orange to-grit-red flex items-center justify-center">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
                {/* Grid pattern overlay */}
                <div
                  className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px',
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
