import React, { useState, useEffect } from 'react';
import { STEPS, MAX_RANDOM_TEMPLATES } from './utils/constants';
import { authService } from './services/authService';
import { templateService } from './services/templateService';
import { generatorService } from './services/generatorService';
import { aiService } from './services/aiService';

// Components
import GoogleAuth from './components/GoogleAuth';
import InputForm from './components/inputForm';
import TemplateSelector from './components/templateSelector';
import Preview from './components/preview';
import ExportPanel from './components/exportPanel';
import Header from './components/header';
import Sidebar from './components/Sidebar';
import Loader from './components/Loader';

export default function App() {
  const [step, setStep] = useState(STEPS.AUTH);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [maxStepReached, setMaxStepReached] = useState(0);

  const [formData, setFormData] = useState({
    name: '',
    title: '',
    bio: '',
    email: '',
    phone: '',
    location: '',
    profileImage: '',
    skills: [],
    experience: [],
    education: [],
    projects: [],
    social: { github: '', linkedin: '', website: '' }
  });

  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [shownTemplates, setShownTemplates] = useState([]);

  const [customStyles, setCustomStyles] = useState({
    primaryColor: '#3b82f6',
    backgroundColor: '#ffffff',
    textColor: '#1f2937',
    fontFamily: 'Inter',
    fontSize: '16px',
    darkMode: false,
    accentColor: '#10b981'
  });

  const [previewHtml, setPreviewHtml] = useState('');

  useEffect(() => {
    if (token) {
      fetchUser();
      fetchTemplates();
    }
  }, [token]);

  useEffect(() => {
    const steps = [STEPS.INPUT, STEPS.TEMPLATE, STEPS.PREVIEW, STEPS.EXPORT];
    const currentIdx = steps.indexOf(step);
    if (currentIdx > maxStepReached) {
      setMaxStepReached(currentIdx);
    }
  }, [step, maxStepReached]);

  const fetchUser = async () => {
    try {
      const data = await authService.getMe();
      setUser(data);
      setStep(STEPS.INPUT);
    } catch (err) {
      handleLogout();
    }
  };

  const fetchTemplates = async () => {
    try {
      const data = await templateService.getTemplates();
      setTemplates(data.templates || []);
    } catch (err) {
      showMessage('error', 'Failed to load templates');
    }
  };

  const handleGoogleAuth = async (credentialResponse) => {
    setLoading(true);
    try {
      const data = await authService.googleAuth(credentialResponse.credential);
      setToken(data.access_token);
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      showMessage('success', 'Logged in successfully!');
      setStep(STEPS.INPUT);
    } catch (err) {
      showMessage('error', err.response?.data?.detail || 'Authentication failed');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setStep(STEPS.AUTH);
  };

  const handleResumeUpload = async (file) => {
    setLoading(true);
    try {
      const data = await generatorService.parseResume(file);
      setFormData(data.parsed_data);
      showMessage('success', 'Resume parsed successfully!');
      setStep(STEPS.TEMPLATE);
    } catch (err) {
      showMessage('error', 'Failed to parse resume');
    }
    setLoading(false);
  };

  const handleManualSubmit = () => {
    if (!formData.name || !formData.email) {
      showMessage('error', 'Name and email are required');
      return;
    }
    setStep(STEPS.TEMPLATE);
  };

  const selectRandomTemplate = () => {
    const availableTemplates = templates.filter(
      t => !shownTemplates.includes(t.id)
    );

    if (availableTemplates.length === 0) {
      showMessage('info', 'All templates shown. Use AI customization!');
      return;
    }

    const random = availableTemplates[Math.floor(Math.random() * availableTemplates.length)];
    setSelectedTemplate(random);
    setShownTemplates(prev => [...prev, random.id]);

    if (shownTemplates.length >= MAX_RANDOM_TEMPLATES - 1) {
      showMessage('info', 'Last random template!');
    }
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
  };

  const generatePreview = async (template = selectedTemplate) => {
    if (!template) {
      showMessage('error', 'Please select a template');
      return;
    }

    setLoading(true);
    try {
      const data = await generatorService.generatePreview(
        formData,
        template.id,
        customStyles
      );
      setPreviewHtml(data.html);
      setStep(STEPS.PREVIEW);
    } catch (err) {
      showMessage('error', 'Failed to generate preview');
    }
    setLoading(false);
  };

  const handleAICommand = async (command) => {
    setLoading(true);
    try {
      const data = await aiService.processCommand(command, formData, customStyles);

      if (data.updated_data) setFormData(data.updated_data);
      if (data.updated_styles) setCustomStyles(data.updated_styles);

      showMessage('success', data.explanation);
      await generatePreview();
    } catch (err) {
      showMessage('error', 'AI command failed');
    }
    setLoading(false);
  };

  const handleDownload = async (type) => {
    setLoading(true);
    try {
      let blob, filename;

      switch (type) {
        case 'portfolio':
          blob = await generatorService.downloadPortfolio(formData, selectedTemplate.id, customStyles);
          filename = 'portfolio.zip';
          break;
        case 'resume':
          blob = await generatorService.downloadResume(formData, selectedTemplate.id, customStyles);
          filename = 'resume.pdf';
          break;
        case 'readme':
          blob = await generatorService.downloadReadme(formData, selectedTemplate.id, customStyles);
          filename = 'README.md';
          break;
        case 'cover-letter':
          blob = await generatorService.downloadCoverLetter(formData, selectedTemplate.id, customStyles, 'Company', 'Role');
          filename = 'cover_letter.pdf';
          break;
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      window.URL.revokeObjectURL(url);

      showMessage('success', `Downloaded ${type}!`);
    } catch (err) {
      showMessage('error', 'Download failed');
    }
    setLoading(false);
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 5000);
  };

  if (!token) {
    return <GoogleAuth onGoogleAuth={handleGoogleAuth} loading={loading} message={message} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        user={user}
        onLogout={handleLogout}
        step={step}
        setStep={setStep}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {message.text && (
        <div className={`fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg ${message.type === 'success' ? 'bg-green-500' :
          message.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
          } text-white max-w-md`}>
          {message.text}
        </div>
      )}

      {loading && <Loader />}

      <div className="flex">
        <Sidebar step={step} setStep={setStep} isOpen={isSidebarOpen} maxStepReached={maxStepReached} />

        <main className={`flex-1 ${step === STEPS.PREVIEW ? '' : 'container mx-auto px-4 py-8'}`}>
          {step === STEPS.INPUT && (
            <InputForm
              formData={formData}
              setFormData={setFormData}
              onManualSubmit={handleManualSubmit}
              onResumeUpload={handleResumeUpload}
            />
          )}

          {step === STEPS.TEMPLATE && (
            <TemplateSelector
              templates={templates}
              selectedTemplate={selectedTemplate}
              shownTemplates={shownTemplates}
              onSelectTemplate={handleTemplateSelect}
              onRandomTemplate={selectRandomTemplate}
              onNext={() => generatePreview()}
            />
          )}

          {step === STEPS.PREVIEW && (
            <Preview
              html={previewHtml}
              formData={formData}
              setFormData={setFormData}
              styles={customStyles}
              setStyles={setCustomStyles}
              onAICommand={handleAICommand}
              onRegenerate={generatePreview}
              onExport={() => setStep(STEPS.EXPORT)}
            />
          )}

          {step === STEPS.EXPORT && (
            <ExportPanel
              onDownload={handleDownload}
              previewHtml={previewHtml}
            />
          )}
        </main>
      </div>
    </div >
  );
}