import React from 'react';
import { RefreshCw, Wand2, ArrowRight } from 'lucide-react';
import Button from '../components/Button';

export default function TemplateSelector({
  templates,
  selectedTemplate,
  shownTemplates,
  onSelectTemplate,
  onRandomTemplate,
  onNext
}) {
  const canUseRandom = shownTemplates.length < 3;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Choose a Template</h2>
        <div className="flex gap-3">
          {canUseRandom && (
            <Button onClick={onRandomTemplate} variant="outline" icon={RefreshCw}>
              Random Template ({3 - shownTemplates.length} left)
            </Button>
          )}
          {!canUseRandom && (
            <Button variant="outline" icon={Wand2}>
              Use AI Customization
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {templates.map((template) => (
          <div
            key={template.id}
            onClick={() => onSelectTemplate(template)}
            className={`cursor-pointer rounded-lg border-2 p-4 transition-all hover:shadow-lg ${
              selectedTemplate?.id === template.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg mb-3 flex items-center justify-center">
              <span className="text-4xl">🎨</span>
            </div>
            <h3 className="font-semibold text-lg text-gray-800 mb-1">
              {template.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2">{template.description}</p>
            <div className="flex flex-wrap gap-1">
              {template.features?.map((feature, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedTemplate && (
        <div className="flex justify-center">
          <Button onClick={onNext} icon={ArrowRight} className="px-8 py-3">
            Preview Portfolio
          </Button>
        </div>
      )}
    </div>
  );
}