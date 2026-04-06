'use client';

import { useState } from 'react';
import { Flame, CheckSquare, ChevronLeft, ChevronRight, Zap, MoreVertical, Coffee, Dumbbell, BookOpen, TrendingUp, Plus } from 'lucide-react';
import { useLongPress } from '@/hooks/use-long-press';
import { ConfirmModal, AddTaskModal } from '@/components/modals';

function MomentumBlockCard({ block, onDelete }: { block: any, onDelete: () => void }) {
  const longPressProps = useLongPress(
    (e) => { e.preventDefault(); onDelete(); },
    undefined,
    500
  );

  return (
    <div 
      {...longPressProps}
      className="bg-surface-container p-4 rounded-lg flex items-center gap-4 hover:bg-surface-container-high transition-colors cursor-pointer select-none"
    >
      <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center">
        <span className={`text-xl font-bold font-headline ${block.color}`}>{block.streak}</span>
      </div>
      <div className="flex-1">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-bold">{block.title}</span>
          <span className="text-xs text-outline">Current Streak: {block.streak} Days</span>
        </div>
        <div className="h-1 bg-surface-container-highest rounded-full overflow-hidden">
          <div className={`h-full bg-gradient-to-r ${block.gradient}`} style={{ width: `${Math.min(block.streak * 5, 100)}%` }}></div>
        </div>
      </div>
      <button className="p-2 hover:bg-surface-variant transition-colors rounded-lg">
        <MoreVertical className="w-5 h-5 text-outline-variant" />
      </button>
    </div>
  );
}

export default function HabitTracker() {
  const [momentumBlocks, setMomentumBlocks] = useState([
    { id: 1, title: 'Cold Shower Discipline', streak: 14, color: 'text-tertiary', gradient: 'from-primary to-tertiary' },
    { id: 2, title: 'Zero Refined Sugar', streak: 8, color: 'text-secondary', gradient: 'from-primary to-secondary' },
  ]);

  const [itemToDelete, setItemToDelete] = useState<number | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddBlock = (newItem: { title: string, desc: string }) => {
    const colors = [
      { color: 'text-tertiary', gradient: 'from-primary to-tertiary' },
      { color: 'text-secondary', gradient: 'from-primary to-secondary' },
      { color: 'text-primary', gradient: 'from-primary to-primary-fixed' }
    ];
    const randomStyle = colors[Math.floor(Math.random() * colors.length)];
    
    setMomentumBlocks([
      ...momentumBlocks, 
      { 
        id: Date.now(), 
        title: newItem.title, 
        streak: parseInt(newItem.desc) || 1, 
        ...randomStyle 
      }
    ]);
  };

  const confirmDelete = () => {
    if (itemToDelete !== null) {
      setMomentumBlocks(momentumBlocks.filter(b => b.id !== itemToDelete));
      setItemToDelete(null);
    }
  };

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto animate-in fade-in duration-500 pb-24 md:pb-12">
      
      {/* Hero Stats / Momentum Display */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10">
        <div className="md:col-span-8 bg-surface-container-low p-8 rounded-xl flex flex-col justify-center relative overflow-hidden border border-outline-variant/5">
          <div className="z-10">
            <span className="text-secondary font-bold tracking-widest uppercase text-xs mb-2 block">Current Momentum</span>
            <h1 className="text-7xl md:text-8xl font-extrabold text-on-surface leading-none mb-4 font-headline">84%</h1>
            <p className="text-outline max-w-md text-sm md:text-base leading-relaxed">
              You are maintaining a peak consistency level this month. Keep the architectural discipline.
            </p>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/2 opacity-5 pointer-events-none flex items-center justify-end pr-8">
            <TrendingUp className="w-64 h-64 text-on-surface" />
          </div>
        </div>
        
        <div className="md:col-span-4 grid grid-rows-2 gap-6">
          <div className="bg-surface-container-high p-6 rounded-xl flex items-center justify-between border border-outline-variant/5 group">
            <div>
              <p className="text-xs text-outline uppercase font-bold tracking-widest mb-1">Longest Streak</p>
              <p className="text-3xl font-bold text-secondary font-headline">24 Days</p>
            </div>
            <Flame className="w-10 h-10 text-secondary fill-secondary/20 group-hover:scale-110 transition-transform" />
          </div>
          
          <div className="bg-surface-container-high p-6 rounded-xl flex items-center justify-between border-l-4 border-tertiary shadow-lg shadow-black/10 group">
            <div>
              <p className="text-xs text-outline uppercase font-bold tracking-widest mb-1">Tasks Today</p>
              <p className="text-3xl font-bold text-tertiary font-headline">12 / 15</p>
            </div>
            <CheckSquare className="w-10 h-10 text-tertiary group-hover:scale-110 transition-transform" />
          </div>
        </div>
      </section>

      {/* Habit Tracker Grid (Architectural Layout) */}
      <section className="mb-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4">
          <h2 className="text-2xl font-bold text-primary font-headline">Monthly Architectural View</h2>
          <div className="flex gap-2">
            <button className="p-2 bg-surface-container-highest rounded-lg hover:bg-surface-bright transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="px-4 py-2 bg-surface-container-highest rounded-lg font-medium text-sm">October 2023</button>
            <button className="p-2 bg-surface-container-highest rounded-lg hover:bg-surface-bright transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="bg-surface-container-low p-1 rounded-xl overflow-x-auto no-scrollbar border border-outline-variant/5">
          <div className="min-w-[800px] bg-surface p-6 rounded-lg">
            <div className="grid grid-cols-[180px_repeat(31,1fr)] gap-1 mb-4">
              <div className="text-xs font-bold text-outline uppercase tracking-widest">Habit / Day</div>
              {/* Day Numbers */}
              {Array.from({ length: 15 }).map((_, i) => (
                <div key={i} className={`text-[10px] text-center ${i === 12 ? 'text-primary font-bold' : 'text-outline'}`}>
                  {i + 1}
                </div>
              ))}
              <div className="text-[10px] text-center text-outline">...</div>
            </div>

            {/* Habit Row 1 */}
            <div className="grid grid-cols-[180px_repeat(31,1fr)] gap-1 py-2 items-center">
              <div className="flex items-center gap-2">
                <Coffee className="w-4 h-4 text-tertiary" />
                <span className="text-sm font-medium">Deep Work 7AM</span>
              </div>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className={`h-6 rounded-sm ${i === 2 ? 'bg-surface-container-highest' : 'bg-tertiary'}`}></div>
              ))}
              <div className="h-6 rounded-sm border-2 border-primary-fixed-dim bg-surface-container-highest"></div>
              <div className="h-6 rounded-sm bg-surface-container-highest opacity-20"></div>
              <div className="h-6 rounded-sm bg-surface-container-highest opacity-20"></div>
            </div>

            {/* Habit Row 2 */}
            <div className="grid grid-cols-[180px_repeat(31,1fr)] gap-1 py-2 items-center">
              <div className="flex items-center gap-2">
                <Dumbbell className="w-4 h-4 text-secondary" />
                <span className="text-sm font-medium">Lifting Session</span>
              </div>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className={`h-6 rounded-sm ${[3, 6, 10].includes(i) ? 'bg-surface-container-highest' : 'bg-secondary'}`}></div>
              ))}
              <div className="h-6 rounded-sm border-2 border-primary-fixed-dim bg-surface-container-highest"></div>
              <div className="h-6 rounded-sm bg-surface-container-highest opacity-20"></div>
              <div className="h-6 rounded-sm bg-surface-container-highest opacity-20"></div>
            </div>

            {/* Habit Row 3 */}
            <div className="grid grid-cols-[180px_repeat(31,1fr)] gap-1 py-2 items-center">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Read 20 Pages</span>
              </div>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-6 rounded-sm bg-primary"></div>
              ))}
              <div className="h-6 rounded-sm border-2 border-primary-fixed-dim bg-primary"></div>
              <div className="h-6 rounded-sm bg-surface-container-highest opacity-20"></div>
              <div className="h-6 rounded-sm bg-surface-container-highest opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Actions (Asymmetric Bento Grid) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Streak Card */}
        <div className="lg:col-span-2 bg-surface-container-low p-6 rounded-xl border border-outline-variant/5">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2 font-headline">
              <Zap className="w-5 h-5 text-secondary fill-secondary/20" />
              Active Momentum Blocks
            </h3>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Adicionar
            </button>
          </div>
          
          <div className="space-y-4">
            {momentumBlocks.map(block => (
              <MomentumBlockCard key={block.id} block={block} onDelete={() => setItemToDelete(block.id)} />
            ))}
            {momentumBlocks.length === 0 && (
              <p className="text-sm text-outline text-center py-4">Nenhum bloco de momentum ativo.</p>
            )}
          </div>
          <p className="text-xs text-outline mt-4 text-center">Pressione e segure um bloco por 0.5s para excluir.</p>
        </div>

        {/* Growth Insights */}
        <div className="bg-surface-container-highest p-6 rounded-xl relative overflow-hidden border border-outline-variant/5">
          <h3 className="text-lg font-bold mb-4 font-headline">Architect Insights</h3>
          <p className="text-sm text-outline mb-6 leading-relaxed">
            Your consistency in &quot;Deep Work&quot; has increased by 15% since removing social media apps before noon.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-tertiary"></div>
              <span className="text-xs font-medium">Morning Peak: 08:30 AM</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
              <span className="text-xs font-medium">Energy Dip: 03:15 PM</span>
            </div>
          </div>
          
          {/* Decorative Glass Element */}
          <div className="mt-8 p-4 bg-primary/5 backdrop-blur-md rounded-lg border border-primary/10">
            <span className="text-xs font-bold text-primary block mb-1 tracking-widest uppercase">Recommended Adjust:</span>
            <p className="text-[10px] text-primary-fixed leading-relaxed">Schedule lifting sessions during the 03:15 PM dip to reset metabolism.</p>
          </div>
        </div>
      </section>

      <ConfirmModal 
        isOpen={itemToDelete !== null}
        title="Excluir Bloco de Momentum"
        message="Tem certeza que deseja excluir este bloco? Esta ação não pode ser desfeita."
        onConfirm={confirmDelete}
        onCancel={() => setItemToDelete(null)}
      />

      <AddTaskModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddBlock}
        title="Novo Bloco de Momentum"
        descLabel="Dias de Streak Inicial (ex: 1)"
      />

    </div>
  );
}
