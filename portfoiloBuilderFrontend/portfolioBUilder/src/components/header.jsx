import React from 'react';
import { LogOut, User } from 'lucide-react';
import { STEPS } from '../utils/constants';

export default function Header({ user, onLogout, step, setStep, toggleSidebar }) {
  const steps = [
    { key: STEPS.INPUT, label: 'Input' },
    { key: STEPS.TEMPLATE, label: 'Template' },
    { key: STEPS.PREVIEW, label: 'Preview' },
    { key: STEPS.EXPORT, label: 'Export' }
  ];

  const currentStepIndex = steps.findIndex(s => s.key === step);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <h1
              onClick={toggleSidebar}
              className="text-2xl font-bold text-blue-600 cursor-pointer hover:text-blue-700 transition-colors"
            >
              Portfolio Generator
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            {user && (
              <div className="flex items-center space-x-2">
                {user.picture && (
                  <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full" />
                )}
                <span className="text-sm text-gray-700">{user.name}</span>
              </div>
            )}
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}