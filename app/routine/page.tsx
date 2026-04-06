'use client';

import { useState } from 'react';
import { Sun, Moon, CloudSun, Plus, GripVertical, ListTodo } from 'lucide-react';
import { useLongPress } from '@/hooks/use-long-press';
import { ConfirmModal, AddTaskModal } from '@/components/modals';

function PoolTaskCard({ task, onDelete }: { task: any, onDelete: () => void }) {
  const longPressProps = useLongPress(
    (e) => { e.preventDefault(); onDelete(); },
    undefined,
    500
  );

  return (
    <div 
      {...longPressProps}
      className="bg-surface-container-highest p-4 rounded-lg flex items-center justify-between border-l-2 border-transparent hover:border-primary transition-all cursor-grab active:cursor-grabbing select-none"
    >
      <div>
        <p className="text-sm font-bold text-on-surface">{task.title}</p>
        <p className="text-xs text-outline-variant mt-0.5">{task.cat}</p>
      </div>
      <GripVertical className="w-4 h-4 text-outline-variant" />
    </div>
  );
}

function TimeSlotCard({ slot, color, onDelete }: { slot: any, color: string, onDelete: () => void }) {
  const longPressProps = useLongPress(
    (e) => { e.preventDefault(); onDelete(); },
    undefined,
    500
  );

  return (
    <div className="flex gap-6 group/slot">
      <div className="w-16 pt-3 text-right">
        <span className="text-sm font-bold text-outline-variant">{slot.time}</span>
      </div>
      <div 
        {...longPressProps}
        className={`flex-1 bg-surface-container-low p-5 rounded-xl border-l-4 ${color} hover:bg-surface-container transition-colors cursor-grab active:cursor-grabbing shadow-sm select-none`}
      >
        <div className="flex justify-between items-start">
          <div>
            <p className="font-bold text-on-surface text-lg">{slot.title}</p>
            <p className="text-sm text-outline-variant mt-1">{slot.desc}</p>
          </div>
          <GripVertical className="w-5 h-5 text-outline-variant group-hover/slot:text-on-surface transition-colors" />
        </div>
      </div>
    </div>
  );
}

export default function RoutinePlanner() {
  const [poolTasks, setPoolTasks] = useState([
    { id: 1, title: 'Revisar Fluxos UX', cat: 'Prioridade Alta' },
    { id: 2, title: 'Treino de Força', cat: 'Saúde' },
    { id: 3, title: 'Estudo de Rust', cat: 'Desenvolvimento' },
    { id: 4, title: 'Organizar Finanças', cat: 'Administrativo' },
  ]);

  const [morningSlots, setMorningSlots] = useState([
    { id: 1, time: '06:00', title: 'Acordar & Hidratação', desc: 'Sem telas. Água com limão.' },
    { id: 2, time: '06:30', title: 'Treino Físico', desc: 'Musculação ou Corrida (45m)' },
    { id: 3, time: '08:00', title: 'Deep Work: Bloco 1', desc: 'Trabalho mais importante do dia' },
  ]);

  const [afternoonSlots, setAfternoonSlots] = useState([
    { id: 1, time: '13:00', title: 'Reuniões & Alinhamentos', desc: 'Comunicação síncrona' },
    { id: 2, time: '15:00', title: 'Deep Work: Bloco 2', desc: 'Tarefas secundárias' },
  ]);

  const [nightSlots, setNightSlots] = useState([
    { id: 1, time: '19:00', title: 'Descompressão', desc: 'Leitura ou Estudo Leve' },
    { id: 2, time: '21:30', title: 'Wind Down', desc: 'Preparação para dormir' },
  ]);

  const [itemToDelete, setItemToDelete] = useState<{ id: number, type: 'pool' | 'morning' | 'afternoon' | 'night' } | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addModalType, setAddModalType] = useState<'pool' | 'morning' | 'afternoon' | 'night'>('pool');

  const openAddModal = (type: 'pool' | 'morning' | 'afternoon' | 'night') => {
    setAddModalType(type);
    setIsAddModalOpen(true);
  };

  const handleAddItem = (newItem: { title: string, desc: string }) => {
    const id = Date.now();
    if (addModalType === 'pool') {
      setPoolTasks([...poolTasks, { id, title: newItem.title, cat: newItem.desc || 'Geral' }]);
    } else if (addModalType === 'morning') {
      setMorningSlots([...morningSlots, { id, time: newItem.desc || '00:00', title: newItem.title, desc: 'Novo slot' }]);
    } else if (addModalType === 'afternoon') {
      setAfternoonSlots([...afternoonSlots, { id, time: newItem.desc || '00:00', title: newItem.title, desc: 'Novo slot' }]);
    } else if (addModalType === 'night') {
      setNightSlots([...nightSlots, { id, time: newItem.desc || '00:00', title: newItem.title, desc: 'Novo slot' }]);
    }
  };

  const confirmDelete = () => {
    if (!itemToDelete) return;
    const { id, type } = itemToDelete;
    if (type === 'pool') setPoolTasks(poolTasks.filter(t => t.id !== id));
    else if (type === 'morning') setMorningSlots(morningSlots.filter(t => t.id !== id));
    else if (type === 'afternoon') setAfternoonSlots(afternoonSlots.filter(t => t.id !== id));
    else if (type === 'night') setNightSlots(nightSlots.filter(t => t.id !== id));
    setItemToDelete(null);
  };

  return (
    <div className="max-w-7xl mx-auto pb-24 md:pb-12">
      
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-on-surface mb-2">
          Planejamento de Rotina
        </h2>
        <p className="text-outline text-lg">Aloque suas tarefas nos blocos de tempo para garantir execução.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Task Pool Sidebar */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-on-surface">
                <ListTodo className="w-5 h-5 text-primary" />
                <h3 className="font-bold font-headline">Task Pool</h3>
              </div>
              <span className="bg-surface-container-highest text-xs font-bold px-2 py-1 rounded text-outline">{poolTasks.length}</span>
            </div>
            
            <div className="space-y-3 mb-6">
              {poolTasks.map(task => (
                <PoolTaskCard key={task.id} task={task} onDelete={() => setItemToDelete({ id: task.id, type: 'pool' })} />
              ))}
              {poolTasks.length === 0 && (
                <p className="text-sm text-outline text-center py-4">Nenhuma tarefa no pool.</p>
              )}
            </div>

            <button 
              onClick={() => openAddModal('pool')}
              className="w-full py-3 rounded-lg border-2 border-dashed border-outline-variant/30 text-outline font-bold text-sm hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Nova Tarefa
            </button>
            <p className="text-xs text-outline mt-4 text-center">Pressione e segure para excluir.</p>
          </div>
        </div>

        {/* Time Blocks */}
        <div className="flex-1 space-y-10">
          
          {/* Morning Block */}
          <section>
            <div className="flex items-center justify-between mb-6 border-b border-outline-variant/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Sun className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-headline text-on-surface">Manhã</h3>
                  <p className="text-xs text-outline uppercase tracking-widest font-bold">06:00 - 12:00</p>
                </div>
              </div>
              <button onClick={() => openAddModal('morning')} className="text-sm font-bold text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
                <Plus className="w-4 h-4" /> Adicionar Slot
              </button>
            </div>
            <div className="space-y-4">
              {morningSlots.map(slot => (
                <TimeSlotCard key={slot.id} slot={slot} color="border-secondary" onDelete={() => setItemToDelete({ id: slot.id, type: 'morning' })} />
              ))}
            </div>
          </section>

          {/* Afternoon Block */}
          <section>
            <div className="flex items-center justify-between mb-6 border-b border-outline-variant/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <CloudSun className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-headline text-on-surface">Tarde</h3>
                  <p className="text-xs text-outline uppercase tracking-widest font-bold">13:00 - 18:00</p>
                </div>
              </div>
              <button onClick={() => openAddModal('afternoon')} className="text-sm font-bold text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
                <Plus className="w-4 h-4" /> Adicionar Slot
              </button>
            </div>
            <div className="space-y-4">
              {afternoonSlots.map(slot => (
                <TimeSlotCard key={slot.id} slot={slot} color="border-primary" onDelete={() => setItemToDelete({ id: slot.id, type: 'afternoon' })} />
              ))}
            </div>
          </section>

          {/* Night Block */}
          <section>
            <div className="flex items-center justify-between mb-6 border-b border-outline-variant/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-tertiary/10 rounded-lg">
                  <Moon className="w-6 h-6 text-tertiary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-headline text-on-surface">Noite</h3>
                  <p className="text-xs text-outline uppercase tracking-widest font-bold">19:00 - 22:00</p>
                </div>
              </div>
              <button onClick={() => openAddModal('night')} className="text-sm font-bold text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
                <Plus className="w-4 h-4" /> Adicionar Slot
              </button>
            </div>
            <div className="space-y-4">
              {nightSlots.map(slot => (
                <TimeSlotCard key={slot.id} slot={slot} color="border-tertiary" onDelete={() => setItemToDelete({ id: slot.id, type: 'night' })} />
              ))}
            </div>
          </section>

        </div>
      </div>

      <ConfirmModal 
        isOpen={itemToDelete !== null}
        title="Excluir Item"
        message="Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita."
        onConfirm={confirmDelete}
        onCancel={() => setItemToDelete(null)}
      />

      <AddTaskModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddItem}
        title={addModalType === 'pool' ? "Nova Tarefa no Pool" : "Novo Slot de Tempo"}
        descLabel={addModalType === 'pool' ? "Categoria" : "Horário (ex: 08:00)"}
      />

    </div>
  );
}
