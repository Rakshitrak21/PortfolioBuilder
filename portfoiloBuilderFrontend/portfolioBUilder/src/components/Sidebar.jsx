import React from 'react';
import { LayoutDashboard, FileText, Eye, Download } from 'lucide-react';
import { STEPS } from '../utils/constants';

export default function Sidebar({ step, setStep, isOpen, maxStepReached }) {
  const steps = [
    { key: STEPS.INPUT, label: 'Input', icon: LayoutDashboard },
    { key: STEPS.TEMPLATE, label: 'Template', icon: FileText },
    { key: STEPS.PREVIEW, label: 'Preview', icon: Eye },
    { key: STEPS.EXPORT, label: 'Export', icon: Download }
  ];

  const currentStepIndex = steps.findIndex(s => s.key === step);

  if (!isOpen) return null;

  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)] hidden md:block transition-all duration-300">
      <nav className="p-4 space-y-2">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          const isActive = step === s.key;
          const isCompleted = idx < currentStepIndex;
          const isDisabled = idx > maxStepReached;

          return (
            <button
              key={s.key}
              onClick={() => !isDisabled && setStep(s.key)}
              disabled={isDisabled}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive
                  ? 'bg-blue-50 text-blue-600'
                  : !isDisabled
                    ? 'text-gray-700 hover:bg-gray-50'
                    : 'text-gray-400 cursor-not-allowed'
                }`}
            >
              <Icon size={20} />
              <span className="font-medium">{s.label}</span>
              {isCompleted && (
                <div className="ml-auto w-2 h-2 rounded-full bg-green-500" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
