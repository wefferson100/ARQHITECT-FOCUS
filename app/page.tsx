'use client';

import { useState } from 'react';
import { Flame, Timer, Clock, Check, CheckCircle2, Zap, Plus } from 'lucide-react';
import { useLongPress } from '@/hooks/use-long-press';
import { ConfirmModal, AddTaskModal } from '@/components/modals';

function TaskCard({ task, onToggle, onDelete }: { task: any, onToggle: () => void, onDelete: () => void }) {
  const longPressProps = useLongPress(
    (e) => { e.preventDefault(); onDelete(); },
    (e) => { onToggle(); },
    500
  );

  return (
    <div 
      {...longPressProps}
      className={`bg-surface-container-low hover:bg-surface-container-high transition-colors p-5 rounded-lg flex items-center justify-between group border border-outline-variant/5 cursor-pointer select-none ${task.completed ? 'opacity-60 bg-surface-container-lowest' : ''}`}
    >
      <div className="flex items-center gap-4">
        <div className={`w-1.5 h-10 ${task.color} rounded-full`}></div>
        <div>
          <p className={`text-on-surface font-semibold ${task.completed ? 'line-through' : ''}`}>{task.title}</p>
          <p className="text-xs text-outline mt-1 flex items-center gap-1.5">
            {task.completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />} 
            {task.desc}
          </p>
        </div>
      </div>
      <button 
        onClick={(e) => { e.stopPropagation(); onToggle(); }}
        className={`p-2 rounded transition-colors ${task.completed ? 'text-tertiary' : 'opacity-0 group-hover:opacity-100 border border-outline-variant/30 hover:bg-primary hover:text-on-primary hover:border-primary'}`}
      >
        {task.completed ? <CheckCircle2 className="w-6 h-6 fill-tertiary/20" /> : <Check className="w-4 h-4" />}
      </button>
    </div>
  );
}

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Finalizar Blueprint do Projeto X', desc: '09:00 - 11:30', color: 'bg-primary', completed: false },
    { id: 2, title: 'Revisão Técnica de Infraestrutura', desc: '14:00 - 15:30', color: 'bg-secondary', completed: false },
    { id: 3, title: 'Rotina Matinal: Planejamento', desc: 'Finalizado', color: 'bg-tertiary', completed: true },
  ]);

  const [taskToDelete, setTaskToDelete] = useState<number | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddTask = (newTask: { title: string, desc: string }) => {
    const colors = ['bg-primary', 'bg-secondary', 'bg-tertiary', 'bg-outline'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setTasks([...tasks, { id: Date.now(), title: newTask.title, desc: newTask.desc, color: randomColor, completed: false }]);
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed, desc: !t.completed ? 'Finalizado' : t.desc } : t));
  };

  const confirmDelete = () => {
    if (taskToDelete !== null) {
      setTasks(tasks.filter(t => t.id !== taskToDelete));
      setTaskToDelete(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24 md:pb-12">
      
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-on-surface mb-2">
            Bom dia, Arquiteto.
          </h2>
          <p className="text-outline text-lg">Seu foco atual é <strong className="text-primary font-bold">Deep Work</strong>.</p>
        </div>
        <div className="flex items-center gap-3 bg-surface-container-low px-5 py-3 rounded-xl border border-outline-variant/10">
          <Flame className="w-5 h-5 text-secondary" />
          <div>
            <p className="text-xs text-outline font-bold uppercase tracking-widest">Momentum</p>
            <p className="text-on-surface font-bold">12 Dias Seguidos</p>
          </div>
        </div>
      </div>

      {/* Daily Progress Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        
        {/* Main Metric */}
        <div className="lg:col-span-5 bg-surface-container-highest p-8 rounded-2xl border border-outline-variant/10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
          <div>
            <h3 className="text-sm font-bold text-outline uppercase tracking-widest mb-1">Score de Disciplina</h3>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-6xl font-bold font-headline text-on-surface tracking-tighter">84</span>
              <span className="text-tertiary font-bold">/ 100</span>
            </div>
          </div>
          <div className="mt-8">
            <div className="w-full bg-surface-container-low h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full w-[84%]"></div>
            </div>
            <p className="text-xs text-outline mt-3 font-medium">+4 pontos desde ontem</p>
          </div>
        </div>

        {/* Secondary Metrics */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/5 flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <Timer className="w-5 h-5 text-tertiary" />
              <h3 className="text-sm font-bold text-outline uppercase tracking-widest">Foco Total</h3>
            </div>
            <p className="text-3xl font-bold font-headline text-on-surface">3h 45m</p>
          </div>
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/5 flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-secondary" />
              <h3 className="text-sm font-bold text-outline uppercase tracking-widest">Energia</h3>
            </div>
            <p className="text-3xl font-bold font-headline text-on-surface">Alta</p>
          </div>
        </div>

        {/* Quote / Insight */}
        <div className="lg:col-span-4 bg-surface-container-low p-6 rounded-2xl relative overflow-hidden border border-outline-variant/5 flex flex-col justify-center">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="text-6xl font-serif">&quot;</span>
          </div>
          <p className="text-on-surface text-lg italic leading-relaxed relative z-10">
            &quot;A disciplina é a ponte entre metas e realizações.&quot;
          </p>
          <p className="text-secondary text-sm font-bold mt-4 tracking-widest uppercase">— Jim Rohn</p>
        </div>

      </div>

      {/* Critical Tasks & Quick Habits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Critical Tasks */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold font-headline text-on-surface">Tarefas Críticas</h3>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Adicionar
            </button>
          </div>
          <div className="space-y-3">
            {tasks.map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onToggle={() => toggleTask(task.id)} 
                onDelete={() => setTaskToDelete(task.id)} 
              />
            ))}
            {tasks.length === 0 && (
              <div className="text-center p-8 bg-surface-container-low rounded-xl border border-outline-variant/10">
                <p className="text-outline">Nenhuma tarefa crítica no momento.</p>
              </div>
            )}
          </div>
          <p className="text-xs text-outline mt-4 text-center">Pressione e segure uma tarefa por 0.5s para excluir.</p>
        </div>

        {/* Quick Habits */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold font-headline text-on-surface">Hábitos Diários</h3>
            <button className="text-sm font-bold text-outline hover:text-on-surface transition-colors">Gerenciar</button>
          </div>
          <div className="bg-surface-container-highest p-6 rounded-2xl border border-outline-variant/5 space-y-5">
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-on-surface font-bold">Leitura (20m)</p>
                <p className="text-xs text-outline mt-0.5">Faltam 10m</p>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">50%</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-on-surface font-bold">Treino Físico</p>
                <p className="text-xs text-outline mt-0.5">Concluído</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-tertiary flex items-center justify-center">
                <Check className="w-5 h-5 text-on-primary" />
              </div>
            </div>

            <div className="flex items-center justify-between opacity-60">
              <div>
                <p className="text-on-surface font-bold">Meditação</p>
                <p className="text-xs text-outline mt-0.5">Pendente</p>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-outline-variant flex items-center justify-center">
              </div>
            </div>

          </div>
        </div>

      </div>

      <ConfirmModal 
        isOpen={taskToDelete !== null}
        title="Excluir Tarefa"
        message="Tem certeza que deseja excluir esta tarefa? Esta ação não pode ser desfeita."
        onConfirm={confirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />

      <AddTaskModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddTask}
        title="Nova Tarefa Crítica"
        descLabel="Horário / Detalhes"
      />

    </div>
  );
}
