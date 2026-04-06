import { Flame, TrendingUp, Sun, Briefcase, Dumbbell, BrainCircuit } from 'lucide-react';

export default function PerformanceAnalytics() {
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Hero Stats: Bento Grid Pattern */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Streak Card */}
        <div className="md:col-span-2 bg-surface-container-low p-6 flex flex-col justify-between relative overflow-hidden group rounded-xl border border-outline-variant/5">
          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Flame className="w-48 h-48 text-on-surface fill-on-surface" />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-bold text-secondary tracking-widest uppercase mb-1">Current Momentum</p>
            <h3 className="text-6xl font-extrabold font-headline text-on-surface">24 <span className="text-xl font-normal text-outline">Days</span></h3>
          </div>
          <div className="mt-8 flex items-center space-x-3 relative z-10">
            <div className="flex-1 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full w-[80%] bg-gradient-to-r from-secondary to-primary"></div>
            </div>
            <span className="text-[10px] font-bold text-outline uppercase">80% of Goal</span>
          </div>
        </div>

        {/* Discipline Score */}
        <div className="bg-surface-container-low p-6 flex flex-col justify-between border-l-4 border-primary rounded-xl shadow-lg shadow-black/10">
          <div>
            <p className="text-xs font-bold text-primary tracking-widest uppercase mb-1">Architectural Index</p>
            <h3 className="text-5xl font-extrabold font-headline text-on-surface">92.4</h3>
          </div>
          <p className="text-[10px] text-tertiary mt-4 flex items-center font-bold">
            <TrendingUp className="w-3.5 h-3.5 mr-1.5" />
            +4.2% from last week
          </p>
        </div>

        {/* Deep Work Hours */}
        <div className="bg-surface-container-low p-6 flex flex-col justify-between rounded-xl border border-outline-variant/5">
          <div>
            <p className="text-xs font-bold text-outline tracking-widest uppercase mb-1">Focus Time</p>
            <h3 className="text-5xl font-extrabold font-headline text-on-surface">128h</h3>
          </div>
          <p className="text-[10px] text-outline mt-4 uppercase tracking-widest font-bold">This month total</p>
        </div>
      </div>

      {/* Detailed Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Discipline Graph (Large) */}
        <div className="lg:col-span-2 bg-surface-container-low p-8 rounded-xl border border-outline-variant/5">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h4 className="text-xl font-bold font-headline">Discipline Evolution</h4>
              <p className="text-sm text-outline mt-1">Consistency over the last 30 days</p>
            </div>
            <div className="flex space-x-2">
              <button className="px-3 py-1.5 text-[10px] font-bold bg-surface-container-highest text-primary border border-primary/20 rounded">MONTH</button>
              <button className="px-3 py-1.5 text-[10px] font-bold text-outline hover:text-on-surface transition-colors rounded">QUARTER</button>
            </div>
          </div>

          {/* Custom Visual Graph */}
          <div className="h-64 flex items-end justify-between space-x-2 relative">
            {/* Horizontal Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              <div className="w-full border-t border-outline-variant/10"></div>
              <div className="w-full border-t border-outline-variant/10"></div>
              <div className="w-full border-t border-outline-variant/10"></div>
              <div className="w-full border-t border-outline-variant/10"></div>
            </div>

            {/* Graph Bars */}
            {[40, 55, 45, 70, 65, 85, 92, 50, 60, 75, 80, 95].map((height, i) => (
              <div 
                key={i} 
                className={`flex-1 rounded-t-sm transition-all cursor-pointer hover:opacity-80 ${
                  i === 6 || i === 11 ? 'bg-primary' : 
                  height > 80 ? 'bg-primary/60' : 
                  height > 60 ? 'bg-primary/40' : 'bg-primary/20'
                }`}
                style={{ height: `${height}%` }}
              ></div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] text-outline font-bold tracking-widest uppercase">
            <span>Day 01</span>
            <span>Day 15</span>
            <span>Today</span>
          </div>
        </div>

        {/* Monthly Summary / Heatmap */}
        <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/5">
          <h4 className="text-xl font-bold font-headline mb-2">Consistency Grid</h4>
          <p className="text-sm text-outline mb-6">Execution frequency by hour</p>
          
          <div className="grid grid-cols-7 gap-1.5">
            {/* Hour indicators (0-23 visualized as a grid) */}
            {/* Row 1: Early Morning */}
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-tertiary/20 rounded-sm"></div>
            <div className="aspect-square bg-tertiary/40 rounded-sm"></div>
            <div className="aspect-square bg-tertiary rounded-sm"></div>
            <div className="aspect-square bg-tertiary rounded-sm"></div>
            
            {/* Row 2: Late Morning */}
            <div className="aspect-square bg-tertiary/80 rounded-sm"></div>
            <div className="aspect-square bg-tertiary/60 rounded-sm"></div>
            <div className="aspect-square bg-tertiary/40 rounded-sm"></div>
            <div className="aspect-square bg-tertiary/20 rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            
            {/* Row 3: Afternoon */}
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-tertiary/40 rounded-sm"></div>
            <div className="aspect-square bg-tertiary/60 rounded-sm"></div>
            <div className="aspect-square bg-tertiary rounded-sm"></div>
            <div className="aspect-square bg-tertiary rounded-sm"></div>
            <div className="aspect-square bg-tertiary/80 rounded-sm"></div>
            <div className="aspect-square bg-tertiary/60 rounded-sm"></div>
            
            {/* Row 4: Night */}
            <div className="aspect-square bg-tertiary/20 rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
            <div className="aspect-square bg-surface-container-highest rounded-sm"></div>
          </div>
          
          <div className="mt-8 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-outline font-medium">Prime Performance Window</span>
              <span className="font-bold text-tertiary">06:00 - 09:00</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-outline font-medium">Completion Rate</span>
              <span className="font-bold text-on-surface">88%</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-outline font-medium">Missed Routine Flags</span>
              <span className="font-bold text-error">2</span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Breakdown List */}
      <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/5">
        <h4 className="text-xl font-bold font-headline mb-8">Routine Efficiency</h4>
        <div className="space-y-8">
          {/* Routine Item */}
          <div className="flex items-center group">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary transition-colors group-hover:text-on-primary">
              <Sun className="w-6 h-6" />
            </div>
            <div className="ml-6 flex-1">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-bold uppercase tracking-widest">Morning Protocol</span>
                <span className="text-xs font-bold text-tertiary tracking-widest">98% COMPLIANCE</span>
              </div>
              <div className="w-full h-[2px] bg-surface-container-highest">
                <div className="h-full bg-tertiary w-[98%]"></div>
              </div>
            </div>
            <div className="ml-12 text-right hidden md:block">
              <p className="text-[10px] text-outline uppercase font-bold tracking-widest mb-1">Avg. Duration</p>
              <p className="text-sm font-bold">45m 12s</p>
            </div>
          </div>

          {/* Routine Item */}
          <div className="flex items-center group">
            <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary transition-colors group-hover:text-on-secondary">
              <Briefcase className="w-6 h-6" />
            </div>
            <div className="ml-6 flex-1">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-bold uppercase tracking-widest">Deep Work Block A</span>
                <span className="text-xs font-bold text-primary tracking-widest">82% COMPLIANCE</span>
              </div>
              <div className="w-full h-[2px] bg-surface-container-highest">
                <div className="h-full bg-primary w-[82%]"></div>
              </div>
            </div>
            <div className="ml-12 text-right hidden md:block">
              <p className="text-[10px] text-outline uppercase font-bold tracking-widest mb-1">Avg. Duration</p>
              <p className="text-sm font-bold">1h 55m</p>
            </div>
          </div>

          {/* Routine Item */}
          <div className="flex items-center group">
            <div className="h-12 w-12 rounded-xl bg-outline/10 flex items-center justify-center text-outline group-hover:bg-outline transition-colors group-hover:text-surface">
              <Dumbbell className="w-6 h-6" />
            </div>
            <div className="ml-6 flex-1">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-bold uppercase tracking-widest">Physical Calibration</span>
                <span className="text-xs font-bold text-outline tracking-widest">65% COMPLIANCE</span>
              </div>
              <div className="w-full h-[2px] bg-surface-container-highest">
                <div className="h-full bg-outline w-[65%]"></div>
              </div>
            </div>
            <div className="ml-12 text-right hidden md:block">
              <p className="text-[10px] text-outline uppercase font-bold tracking-widest mb-1">Avg. Duration</p>
              <p className="text-sm font-bold">52m 00s</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insight Section */}
      <div className="bg-surface-container-low/50 backdrop-blur-md p-8 border border-primary/20 rounded-xl flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
        <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-on-primary-container flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20">
          <BrainCircuit className="w-7 h-7 text-on-primary" />
        </div>
        <div className="flex-1">
          <h5 className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Architect AI Insight</h5>
          <p className="text-on-surface leading-relaxed max-w-3xl">
            Your performance is peaking between <strong className="text-tertiary">06:45</strong> and <strong className="text-tertiary">08:30</strong>. However, there is a consistent drop-off on Wednesday afternoons. Consider shifting your &quot;Physical Calibration&quot; to this window to prevent stagnation.
          </p>
        </div>
        <button className="text-xs font-bold text-primary border-b border-primary/30 pb-1 hover:text-on-primary-container hover:border-on-primary-container transition-colors uppercase tracking-widest whitespace-nowrap">
          Optimize Routine
        </button>
      </div>
    </div>
  );
}
