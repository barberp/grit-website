import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '../lib/utils';

type ClassType = 'strength' | 'conditioning' | 'mobility' | 'olympic' | 'specialty';

interface ScheduleClass {
  name: string;
  time: string;
  duration: string;
  coach: string;
  type: ClassType;
  intensity: 1 | 2 | 3;
  spots: number;
}

const classTypeColors: Record<ClassType, string> = {
  strength: 'bg-grit-orange',
  conditioning: 'bg-grit-red',
  mobility: 'bg-emerald-500',
  olympic: 'bg-violet-500',
  specialty: 'bg-amber-500',
};

const classTypeLabels: Record<ClassType, string> = {
  strength: 'Strength',
  conditioning: 'Conditioning',
  mobility: 'Mobility',
  olympic: 'Olympic Lifting',
  specialty: 'Specialty',
};

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const schedule: Record<string, ScheduleClass[]> = {
  Monday: [
    { name: 'Morning Grind', time: '6:00 AM', duration: '60 min', coach: 'Marcus', type: 'strength', intensity: 3, spots: 4 },
    { name: 'Olympic Lifting', time: '9:00 AM', duration: '75 min', coach: 'Sarah', type: 'olympic', intensity: 2, spots: 6 },
    { name: 'Lunch Express', time: '12:00 PM', duration: '45 min', coach: 'David', type: 'conditioning', intensity: 3, spots: 8 },
    { name: 'Mobility Flow', time: '5:00 PM', duration: '45 min', coach: 'Elena', type: 'mobility', intensity: 1, spots: 12 },
    { name: 'Evening Strength', time: '6:00 PM', duration: '60 min', coach: 'Jake', type: 'strength', intensity: 3, spots: 2 },
  ],
  Tuesday: [
    { name: 'HIIT Blast', time: '6:00 AM', duration: '45 min', coach: 'David', type: 'conditioning', intensity: 3, spots: 6 },
    { name: 'Powerlifting', time: '10:00 AM', duration: '90 min', coach: 'Jake', type: 'strength', intensity: 3, spots: 5 },
    { name: 'Lunch Lift', time: '12:00 PM', duration: '60 min', coach: 'Marcus', type: 'strength', intensity: 2, spots: 7 },
    { name: 'Recovery Session', time: '4:00 PM', duration: '60 min', coach: 'Elena', type: 'mobility', intensity: 1, spots: 10 },
    { name: 'Metcon Madness', time: '6:30 PM', duration: '45 min', coach: 'David', type: 'conditioning', intensity: 3, spots: 3 },
  ],
  Wednesday: [
    { name: 'Morning Grind', time: '6:00 AM', duration: '60 min', coach: 'Marcus', type: 'strength', intensity: 3, spots: 5 },
    { name: 'Oly Technique', time: '9:00 AM', duration: '75 min', coach: 'Sarah', type: 'olympic', intensity: 2, spots: 8 },
    { name: 'Core & Carry', time: '12:00 PM', duration: '45 min', coach: 'Elena', type: 'specialty', intensity: 2, spots: 10 },
    { name: 'Barbell Club', time: '5:30 PM', duration: '90 min', coach: 'Jake', type: 'strength', intensity: 3, spots: 4 },
    { name: 'Cardio Crusher', time: '7:00 PM', duration: '45 min', coach: 'David', type: 'conditioning', intensity: 3, spots: 6 },
  ],
  Thursday: [
    { name: 'Sunrise Sweat', time: '5:30 AM', duration: '45 min', coach: 'David', type: 'conditioning', intensity: 2, spots: 8 },
    { name: 'Olympic Lifting', time: '9:00 AM', duration: '75 min', coach: 'Sarah', type: 'olympic', intensity: 2, spots: 7 },
    { name: 'Lunch Express', time: '12:00 PM', duration: '45 min', coach: 'Marcus', type: 'conditioning', intensity: 3, spots: 5 },
    { name: 'Mobility Flow', time: '5:00 PM', duration: '45 min', coach: 'Elena', type: 'mobility', intensity: 1, spots: 14 },
    { name: 'Strength Lab', time: '6:00 PM', duration: '75 min', coach: 'Jake', type: 'strength', intensity: 3, spots: 3 },
  ],
  Friday: [
    { name: 'Morning Grind', time: '6:00 AM', duration: '60 min', coach: 'Marcus', type: 'strength', intensity: 3, spots: 6 },
    { name: 'Kettlebell Flow', time: '9:00 AM', duration: '60 min', coach: 'David', type: 'specialty', intensity: 2, spots: 10 },
    { name: 'Friday Finisher', time: '12:00 PM', duration: '45 min', coach: 'David', type: 'conditioning', intensity: 3, spots: 4 },
    { name: 'Oly Technique', time: '4:00 PM', duration: '75 min', coach: 'Sarah', type: 'olympic', intensity: 2, spots: 8 },
    { name: 'Happy Hour HIIT', time: '5:30 PM', duration: '45 min', coach: 'Marcus', type: 'conditioning', intensity: 3, spots: 2 },
  ],
  Saturday: [
    { name: 'Weekend Warrior', time: '8:00 AM', duration: '90 min', coach: 'Marcus', type: 'conditioning', intensity: 3, spots: 10 },
    { name: 'Powerlifting Open', time: '10:00 AM', duration: '120 min', coach: 'Jake', type: 'strength', intensity: 3, spots: 8 },
    { name: 'Yoga & Mobility', time: '12:00 PM', duration: '60 min', coach: 'Elena', type: 'mobility', intensity: 1, spots: 15 },
  ],
  Sunday: [
    { name: 'Open Gym', time: '9:00 AM', duration: '180 min', coach: 'Staff', type: 'specialty', intensity: 1, spots: 20 },
    { name: 'Recovery Sunday', time: '11:00 AM', duration: '60 min', coach: 'Elena', type: 'mobility', intensity: 1, spots: 12 },
  ],
};

function IntensityIndicator({ level }: { level: 1 | 2 | 3 }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className={cn(
            'w-1.5 h-3 rounded-sm',
            i <= level ? 'bg-grit-orange' : 'bg-charcoal-600'
          )}
        />
      ))}
    </div>
  );
}

function ClassCard({ classInfo }: { classInfo: ScheduleClass }) {
  const spotsLow = classInfo.spots <= 3;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group bg-charcoal-800 border border-charcoal-700 rounded-xl p-4 hover:border-charcoal-600 hover:bg-charcoal-800/80 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={cn('w-2 h-2 rounded-full', classTypeColors[classInfo.type])} />
          <span className="text-xs text-steel-500">{classTypeLabels[classInfo.type]}</span>
        </div>
        <IntensityIndicator level={classInfo.intensity} />
      </div>

      <h4 className="font-semibold text-white mb-1 group-hover:text-grit-orange transition-colors">
        {classInfo.name}
      </h4>

      <div className="flex items-center gap-3 text-sm text-steel-400 mb-3">
        <span>{classInfo.time}</span>
        <span className="w-1 h-1 bg-steel-600 rounded-full" />
        <span>{classInfo.duration}</span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-steel-500">Coach {classInfo.coach}</span>
        <span
          className={cn(
            'text-xs px-2 py-0.5 rounded-full',
            spotsLow
              ? 'bg-grit-red/20 text-grit-red'
              : 'bg-charcoal-700 text-steel-400'
          )}
        >
          {classInfo.spots} spots
        </span>
      </div>
    </motion.div>
  );
}

export function Schedule() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [filterType, setFilterType] = useState<ClassType | 'all'>('all');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const filteredClasses = schedule[selectedDay].filter(
    (c) => filterType === 'all' || c.type === filterType
  );

  return (
    <section id="schedule" className="relative py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-grit-orange/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-grit-orange/10 border border-grit-orange/20 rounded-full text-sm text-grit-orange font-medium mb-4">
            Weekly Classes
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Class <span className="text-gradient">Schedule</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-steel-400">
            Find the perfect class for your goals. From high-intensity conditioning
            to focused strength work, we've got something for everyone.
          </p>
        </motion.div>

        {/* Day Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                selectedDay === day
                  ? 'bg-gradient-to-r from-grit-orange to-grit-red text-white'
                  : 'bg-charcoal-800 text-steel-400 hover:text-white hover:bg-charcoal-700'
              )}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </motion.div>

        {/* Type Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          <button
            onClick={() => setFilterType('all')}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
              filterType === 'all'
                ? 'bg-charcoal-600 text-white'
                : 'bg-charcoal-800 text-steel-500 hover:text-white'
            )}
          >
            All Classes
          </button>
          {(Object.keys(classTypeLabels) as ClassType[]).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5',
                filterType === type
                  ? 'bg-charcoal-600 text-white'
                  : 'bg-charcoal-800 text-steel-500 hover:text-white'
              )}
            >
              <div className={cn('w-2 h-2 rounded-full', classTypeColors[type])} />
              {classTypeLabels[type]}
            </button>
          ))}
        </motion.div>

        {/* Schedule Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredClasses.length > 0 ? (
              filteredClasses.map((classInfo, index) => (
                <ClassCard key={`${selectedDay}-${classInfo.name}-${index}`} classInfo={classInfo} />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-12 text-steel-500"
              >
                No classes match your filter. Try selecting a different type.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 bg-charcoal-800/50 border border-charcoal-700 rounded-xl"
        >
          <h4 className="font-semibold text-white mb-4">Intensity Guide</h4>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <IntensityIndicator level={1} />
              <span className="text-sm text-steel-400">Beginner-friendly</span>
            </div>
            <div className="flex items-center gap-2">
              <IntensityIndicator level={2} />
              <span className="text-sm text-steel-400">Intermediate</span>
            </div>
            <div className="flex items-center gap-2">
              <IntensityIndicator level={3} />
              <span className="text-sm text-steel-400">Advanced / High Intensity</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
