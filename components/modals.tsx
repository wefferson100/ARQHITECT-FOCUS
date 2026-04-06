'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

export function ConfirmModal({ 
  isOpen, 
  title, 
  message, 
  onConfirm, 
  onCancel 
}: { 
  isOpen: boolean; 
  title: string; 
  message: string; 
  onConfirm: () => void; 
  onCancel: () => void; 
}) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-surface-container-low border border-outline-variant/20 p-6 rounded-xl max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
        <h3 className="text-xl font-bold font-headline mb-2 text-on-surface">{title}</h3>
        <p className="text-outline mb-6 text-sm">{message}</p>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-lg font-bold text-outline hover:bg-surface-variant transition-colors">Cancelar</button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-lg font-bold bg-error text-on-error hover:bg-error/90 transition-colors">Excluir</button>
        </div>
      </div>
    </div>
  );
}

export function AddTaskModal({ 
  isOpen, 
  onClose, 
  onAdd, 
  title = "Nova Tarefa",
  descLabel = "Detalhes / Horário"
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onAdd: (task: {title: string, desc: string}) => void; 
  title?: string;
  descLabel?: string;
}) {
  const [taskName, setTaskName] = useState('');
  const [taskDesc, setTaskDesc] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) return;
    onAdd({ title: taskName, desc: taskDesc });
    setTaskName('');
    setTaskDesc('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-surface-container-low border border-outline-variant/20 p-6 rounded-xl max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold font-headline text-on-surface">{title}</h3>
          <button type="button" onClick={onClose} className="text-outline hover:text-on-surface transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-outline uppercase tracking-widest mb-2">Título</label>
            <input 
              type="text" 
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              className="w-full bg-surface-container-highest border border-outline-variant/20 rounded-lg px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-colors"
              placeholder="Ex: Revisar documentação"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-outline uppercase tracking-widest mb-2">{descLabel}</label>
            <input 
              type="text" 
              value={taskDesc}
              onChange={(e) => setTaskDesc(e.target.value)}
              className="w-full bg-surface-container-highest border border-outline-variant/20 rounded-lg px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-colors"
              placeholder="Ex: 09:00 - 10:00"
            />
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg font-bold text-outline hover:bg-surface-variant transition-colors">Cancelar</button>
            <button type="submit" disabled={!taskName.trim()} className="px-4 py-2 rounded-lg font-bold bg-primary text-on-primary hover:bg-primary/90 transition-colors disabled:opacity-50">Adicionar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
