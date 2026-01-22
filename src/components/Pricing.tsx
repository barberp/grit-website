import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '../lib/utils';

const plans = [
  {
    name: 'Drop-In',
    price: 25,
    period: 'per visit',
    description: 'Perfect for travelers or trying us out',
    features: [
      'Single class access',
      'Full gym equipment',
      'Locker room access',
      'Towel service',
    ],
    notIncluded: ['Coach consultations', 'Nutrition guidance', 'Priority booking'],
    cta: 'Book a Class',
    popular: false,
  },
  {
    name: 'Monthly',
    price: 149,
    period: 'per month',
    description: 'Our most flexible membership',
    features: [
      'Unlimited classes',
      'Open gym access',
      '1 coach consultation/month',
      'Nutrition guidance',
      'Mobile app access',
      'Guest passes (2/month)',
    ],
    notIncluded: ['Priority booking'],
    cta: 'Start Today',
    popular: true,
  },
  {
    name: 'Quarterly',
    price: 399,
    period: 'every 3 months',
    description: 'Commit to the quarter, save more',
    features: [
      'Everything in Monthly',
      '10% savings',
      'Priority class booking',
      '2 coach consultations/month',
      'Free merchandise',
      'Guest passes (4/month)',
    ],
    notIncluded: [],
    cta: 'Get Started',
    popular: false,
    savings: 48,
  },
  {
    name: 'Annual',
    price: 1299,
    period: 'per year',
    description: 'Best value for committed athletes',
    features: [
      'Everything in Quarterly',
      '27% savings',
      'Unlimited consultations',
      'Personalized program',
      'Unlimited guest passes',
      'VIP member events',
    ],
    notIncluded: [],
    cta: 'Join Now',
    popular: false,
    savings: 489,
  },
];

function PricingCard({
  plan,
  index,
}: {
  plan: (typeof plans)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        'relative group',
        plan.popular && 'lg:-mt-4 lg:mb-4'
      )}
    >
      {/* Popular Badge */}
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <span className="px-4 py-1.5 bg-gradient-to-r from-grit-orange to-grit-red text-white text-xs font-bold rounded-full">
            Most Popular
          </span>
        </div>
      )}

      <div
        className={cn(
          'relative h-full bg-charcoal-800 rounded-2xl border overflow-hidden transition-all duration-300',
          plan.popular
            ? 'border-grit-orange/50 shadow-lg shadow-grit-orange/10'
            : 'border-charcoal-700 hover:border-charcoal-600'
        )}
      >
        {/* Gradient overlay for popular */}
        {plan.popular && (
          <div className="absolute inset-0 bg-gradient-to-b from-grit-orange/10 to-transparent opacity-50" />
        )}

        <div className="relative p-6 lg:p-8">
          {/* Header */}
          <div className="mb-6">
            <h3 className="font-display text-2xl font-bold mb-2">{plan.name}</h3>
            <p className="text-steel-500 text-sm">{plan.description}</p>
          </div>

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-baseline gap-1">
              <span className="text-4xl lg:text-5xl font-display font-bold">
                ${plan.price}
              </span>
              <span className="text-steel-500 text-sm">/{plan.period}</span>
            </div>
            {plan.savings && (
              <p className="text-grit-orange text-sm mt-1">
                Save ${plan.savings} vs monthly
              </p>
            )}
          </div>

          {/* Features */}
          <ul className="space-y-3 mb-8">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-grit-orange flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-sm text-steel-300">{feature}</span>
              </li>
            ))}
            {plan.notIncluded.map((feature) => (
              <li key={feature} className="flex items-start gap-3 opacity-50">
                <svg
                  className="w-5 h-5 text-steel-600 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                <span className="text-sm text-steel-500">{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={cn(
              'w-full py-3 px-6 rounded-lg font-semibold transition-all',
              plan.popular
                ? 'bg-gradient-to-r from-grit-orange to-grit-red text-white hover:shadow-lg hover:shadow-grit-orange/25'
                : 'bg-charcoal-700 text-white hover:bg-charcoal-600 border border-charcoal-600'
            )}
          >
            {plan.cta}
          </motion.button>
        </div>

        {/* Bottom gradient line */}
        <div
          className={cn(
            'absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-grit-orange to-grit-red',
            plan.popular ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 transition-opacity'
          )}
        />
      </div>
    </motion.div>
  );
}

export function Pricing() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="pricing" className="relative py-24 md:py-32 bg-charcoal-800/30">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-grit-orange/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-grit-red/5 rounded-full blur-3xl" />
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
            Membership Options
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Invest in Your <span className="text-gradient">Strength</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-steel-400">
            Choose the plan that fits your lifestyle. All memberships include full
            access to our facilities and expert coaching.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} plan={plan} index={index} />
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-steel-500 mb-4">
            All plans include a 7-day satisfaction guarantee. No long-term contracts required.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-steel-400">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-grit-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Secure payments</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-grit-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-grit-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <span>Flexible billing</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
