import React from 'react';
import { Download, FileText, Globe, Mail, Package } from 'lucide-react';
import Button from '../components/Button';

export default function ExportPanel({ onDownload, previewHtml }) {
  const exports = [
    {
      id: 'portfolio',
      title: 'Portfolio Website',
      description: 'Complete HTML, CSS, JS files in a ZIP',
      icon: Globe,
      color: 'blue'
    },
    {
      id: 'resume',
      title: 'Resume PDF',
      description: 'Professional resume based on your data',
      icon: FileText,
      color: 'green'
    },
    {
      id: 'readme',
      title: 'GitHub README',
      description: 'Markdown file for your GitHub profile',
      icon: FileText,
      color: 'purple'
    },
    {
      id: 'cover-letter',
      title: 'Cover Letter',
      description: 'Professional cover letter template',
      icon: Mail,
      color: 'orange'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Export Your Portfolio</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {exports.map((exp) => {
          const Icon = exp.icon;
          return (
            <div
              key={exp.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${exp.color}-100`}>
                  <Icon className={`text-${exp.color}-600`} size={24} />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {exp.title}
              </h3>
              <p className="text-gray-600 mb-4">{exp.description}</p>
              <Button
                onClick={() => onDownload(exp.id)}
                icon={Download}
                className="w-full"
              >
                Download
              </Button>
            </div>
          );
        })}
      </div>

      {/* Download All */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-center text-white">
        <Package size={48} className="mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">Download Everything</h3>
        <p className="mb-6 opacity-90">
          Get all files in one convenient package
        </p>
        <Button
          onClick={() => {
            onDownload('portfolio');
            onDownload('resume');
            onDownload('readme');
          }}
          variant="secondary"
          icon={Download}
          className="bg-white text-blue-600 hover:bg-gray-100"
        >
          Download All Files
        </Button>
      </div>

      {/* Preview Card */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          What's Included?
        </h3>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-green-600 text-sm">✓</span>
            </div>
            <div>
              <strong>Portfolio Website:</strong> Fully responsive HTML, CSS, and JavaScript files ready to deploy
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-green-600 text-sm">✓</span>
            </div>
            <div>
              <strong>Resume PDF:</strong> ATS-friendly format perfect for job applications
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-green-600 text-sm">✓</span>
            </div>
            <div>
              <strong>GitHub README:</strong> Professional markdown for your profile
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-green-600 text-sm">✓</span>
            </div>
            <div>
              <strong>Cover Letter:</strong> Customizable template for applications
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}