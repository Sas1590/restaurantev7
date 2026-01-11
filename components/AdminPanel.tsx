import React, { useState, useEffect } from 'react';
import { useConfig } from '../context/ConfigContext';
import { db } from '../firebase';
import { ref, onValue, remove, update } from 'firebase/database';

interface AdminPanelProps {
  onSaveAndClose: () => void;
  onClose: () => void;
}

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onSaveAndClose, onClose }) => {
  const { config, updateConfig } = useConfig();
  const [localConfig, setLocalConfig] = useState(config);
  
  // Tab State: 'config' or 'messages'
  const [activeTab, setActiveTab] = useState<'config' | 'messages'>('config');
  
  // Messages State
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  // Update local config if global config changes
  useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  // Fetch Messages Listener
  useEffect(() => {
    if (activeTab === 'messages') {
      setLoadingMessages(true);
      const messagesRef = ref(db, 'messages');
      const unsubscribe = onValue(messagesRef, (snapshot) => {
        const data = snapshot.val();
        const loadedMessages: Message[] = [];
        if (data) {
          for (const key in data) {
            loadedMessages.push({
              id: key,
              ...data[key]
            });
          }
          // Sort by date descending (newest first)
          loadedMessages.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        }
        setMessages(loadedMessages);
        setLoadingMessages(false);
      });
      return () => unsubscribe();
    }
  }, [activeTab]);

  const handleChange = (section: keyof typeof localConfig, key: string, value: string) => {
    if (section === 'contact' && key === 'phoneNumbers') {
      setLocalConfig(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [key]: value.split(',').map(s => s.trim()), 
        },
      }));
    } else {
      // @ts-ignore
      setLocalConfig(prev => ({
        ...prev,
        [section]: {
          // @ts-ignore
          ...prev[section],
          [key]: value,
        },
      }));
    }
  };

  const handleSave = () => {
    updateConfig(localConfig);
    onSaveAndClose();
  };

  // Message Actions
  const handleDeleteMessage = (id: string) => {
    if (window.confirm("Estàs segur de voler esborrar aquest missatge?")) {
      remove(ref(db, `messages/${id}`));
    }
  };

  const handleMarkAsRead = (id: string) => {
     update(ref(db, `messages/${id}`), { read: true });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-[100] flex items-center justify-center p-4 overflow-auto">
      <div className="bg-beige text-secondary p-0 rounded-lg shadow-2xl max-w-4xl w-full h-[90vh] flex flex-col relative border border-primary/20 overflow-hidden">
        
        {/* Header with Tabs */}
        <div className="bg-white border-b border-primary/20 px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4 shrink-0">
          <h2 className="font-serif text-3xl font-bold text-secondary flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">settings_suggest</span>
            Gestió Web
          </h2>
          
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('config')}
              className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'config' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Configuració
            </button>
            <button 
              onClick={() => setActiveTab('messages')}
              className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${activeTab === 'messages' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Bústia d'Entrada
              {/* Badge for unread messages (simulated for now based on state if we tracked it globally, otherwise just icon) */}
              <span className="material-symbols-outlined text-sm">mail</span>
            </button>
          </div>
        </div>

        {/* SCROLLABLE CONTENT AREA */}
        <div className="flex-1 overflow-y-auto p-8 bg-beige/50">
          
          {/* --- CONFIGURATION TAB --- */}
          {activeTab === 'config' && (
             <div className="space-y-8 animate-[fadeIn_0.3s_ease-out]">
                {/* Brand Section (LOGO) */}
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent"></div>
                  <h3 className="font-serif text-xl font-semibold text-accent mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined">branding_watermark</span>
                    Identitat (Logo)
                  </h3>
                  <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Logo URL o Base64</label>
                      <textarea
                        value={localConfig.brand.logoUrl}
                        onChange={(e) => handleChange('brand', 'logoUrl', e.target.value)}
                        rows={2}
                        className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-accent outline-none font-mono text-xs"
                        placeholder="Enganxa aquí el codi data:image/png;base64..."
                      ></textarea>
                      <p className="text-[10px] text-gray-400 mt-1">Recomanat: Imatge PNG sense fons optimitzada.</p>
                  </div>
                </div>

                {/* Hero Section */}
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                  <h3 className="font-serif text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined">home</span>
                    Hero (Reserva)
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Títol Formulari</label>
                      <input
                        type="text"
                        value={localConfig.hero.reservationFormTitle}
                        onChange={(e) => handleChange('hero', 'reservationFormTitle', e.target.value)}
                        className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Subtítol</label>
                      <input
                        type="text"
                        value={localConfig.hero.reservationFormSubtitle}
                        onChange={(e) => handleChange('hero', 'reservationFormSubtitle', e.target.value)}
                        className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Telèfon</label>
                      <input
                        type="text"
                        value={localConfig.hero.reservationPhoneNumber}
                        onChange={(e) => handleChange('hero', 'reservationPhoneNumber', e.target.value)}
                        className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Text Botó</label>
                      <input
                        type="text"
                        value={localConfig.hero.reservationButtonText}
                        onChange={(e) => handleChange('hero', 'reservationButtonText', e.target.value)}
                        className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Text Nota Enganxada</label>
                      <input
                        type="text"
                        value={localConfig.hero.stickyNoteText}
                        onChange={(e) => handleChange('hero', 'stickyNoteText', e.target.value)}
                        className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* INTRO Section */}
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#8B5A2B]"></div>
                  <h3 className="font-serif text-xl font-semibold text-[#8B5A2B] mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined">short_text</span>
                      Intro (Filosofia Breu)
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Títol 1 (Petit/Superior)</label>
                        <input
                          type="text"
                          value={localConfig.intro.smallTitle}
                          onChange={(e) => handleChange('intro', 'smallTitle', e.target.value)}
                          className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Títol 2 (Principal)</label>
                        <input
                          type="text"
                          value={localConfig.intro.mainTitle}
                          onChange={(e) => handleChange('intro', 'mainTitle', e.target.value)}
                          className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Descripció</label>
                        <textarea
                          value={localConfig.intro.description}
                          onChange={(e) => handleChange('intro', 'description', e.target.value)}
                          rows={3}
                          className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none"
                        ></textarea>
                      </div>
                  </div>
                </div>

                {/* Philosophy Section */}
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-black"></div>
                  <h3 className="font-serif text-xl font-semibold text-black mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined">history_edu</span>
                      Filosofia i Entorn (Detallat)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Main Titles */}
                      <div className="md:col-span-2 border-b pb-4 mb-2">
                        <h4 className="text-xs font-bold uppercase text-primary mb-3">Encapçalament</h4>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Títol 1 (Petit/Subratllat)</label>
                              <input
                                type="text"
                                value={localConfig.philosophy.sectionTitle}
                                onChange={(e) => handleChange('philosophy', 'sectionTitle', e.target.value)}
                                className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Descripció Lateral</label>
                              <input
                                type="text"
                                value={localConfig.philosophy.description}
                                onChange={(e) => handleChange('philosophy', 'description', e.target.value)}
                                className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Títol 2 (Gran/Línia 1)</label>
                              <input
                                type="text"
                                value={localConfig.philosophy.titleLine1}
                                onChange={(e) => handleChange('philosophy', 'titleLine1', e.target.value)}
                                className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Títol 3 (Gran/Línia 2 Cursiva)</label>
                              <input
                                type="text"
                                value={localConfig.philosophy.titleLine2}
                                onChange={(e) => handleChange('philosophy', 'titleLine2', e.target.value)}
                                className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                              />
                            </div>
                        </div>
                      </div>

                      {/* Sub-blocks */}
                      <div className="md:col-span-2">
                        <h4 className="text-xs font-bold uppercase text-primary mb-3 mt-2">Blocs de Contingut</h4>
                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Left Block */}
                            <div className="space-y-3 p-3 bg-gray-50 rounded">
                              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b pb-1 mb-2">Bloc Esquerra (Producte)</div>
                              <div>
                                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Text Targeta (Sobre imatge)</label>
                                  <input
                                    type="text"
                                    value={localConfig.philosophy.cardTag}
                                    onChange={(e) => handleChange('philosophy', 'cardTag', e.target.value)}
                                    className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary outline-none"
                                  />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Títol Bloc</label>
                                  <input
                                    type="text"
                                    value={localConfig.philosophy.productTitle}
                                    onChange={(e) => handleChange('philosophy', 'productTitle', e.target.value)}
                                    className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary outline-none"
                                  />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Descripció Bloc</label>
                                  <textarea
                                    value={localConfig.philosophy.productDescription}
                                    onChange={(e) => handleChange('philosophy', 'productDescription', e.target.value)}
                                    rows={3}
                                    className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary outline-none resize-none"
                                  ></textarea>
                              </div>
                            </div>

                            {/* Right Block */}
                            <div className="space-y-3 p-3 bg-gray-50 rounded">
                              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b pb-1 mb-2">Bloc Dreta (Història)</div>
                              <div>
                                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Títol Bloc</label>
                                  <input
                                    type="text"
                                    value={localConfig.philosophy.historicTitle}
                                    onChange={(e) => handleChange('philosophy', 'historicTitle', e.target.value)}
                                    className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary outline-none"
                                  />
                              </div>
                              <div>
                                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Descripció Bloc</label>
                                  <textarea
                                    value={localConfig.philosophy.historicDescription}
                                    onChange={(e) => handleChange('philosophy', 'historicDescription', e.target.value)}
                                    rows={3}
                                    className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-primary outline-none resize-none"
                                  ></textarea>
                              </div>
                            </div>
                        </div>
                      </div>
                  </div>
                </div>

                {/* Contact Section */}
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div>
                  <h3 className="font-serif text-xl font-semibold text-secondary mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined">contact_mail</span>
                    Contacte
                  </h3>
                  
                  {/* Info Sub-section */}
                  <div className="space-y-4 mb-6 border-b border-gray-100 pb-6">
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Títol Nota Important</label>
                      <input
                        type="text"
                        value={localConfig.contact.importantNoteTitle}
                        onChange={(e) => handleChange('contact', 'importantNoteTitle', e.target.value)}
                        className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Missatge 1</label>
                          <textarea
                          value={localConfig.contact.importantNoteMessage1}
                          onChange={(e) => handleChange('contact', 'importantNoteMessage1', e.target.value)}
                          rows={2}
                          className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none resize-none"
                          ></textarea>
                      </div>
                      <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Missatge 2</label>
                          <textarea
                          value={localConfig.contact.importantNoteMessage2}
                          onChange={(e) => handleChange('contact', 'importantNoteMessage2', e.target.value)}
                          rows={2}
                          className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none resize-none"
                          ></textarea>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Telèfons (separats per coma)</label>
                      <input
                        type="text"
                        value={localConfig.contact.phoneNumbers.join(', ')}
                        onChange={(e) => handleChange('contact', 'phoneNumbers', e.target.value)}
                        className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none"
                      />
                    </div>
                  </div>

                  {/* Form Config Sub-section */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-secondary mb-3">Configuració Formulari</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Títol del Formulari</label>
                          <input
                            type="text"
                            value={localConfig.contact.formTitle}
                            onChange={(e) => handleChange('contact', 'formTitle', e.target.value)}
                            className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Etiqueta Nom</label>
                          <input
                            type="text"
                            value={localConfig.contact.formNameLabel}
                            onChange={(e) => handleChange('contact', 'formNameLabel', e.target.value)}
                            className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Etiqueta Email</label>
                          <input
                            type="text"
                            value={localConfig.contact.formEmailLabel}
                            onChange={(e) => handleChange('contact', 'formEmailLabel', e.target.value)}
                            className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Etiqueta Telèfon</label>
                          <input
                            type="text"
                            value={localConfig.contact.formPhoneLabel}
                            onChange={(e) => handleChange('contact', 'formPhoneLabel', e.target.value)}
                            className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Etiqueta Assumpte</label>
                          <input
                            type="text"
                            value={localConfig.contact.formSubjectLabel}
                            onChange={(e) => handleChange('contact', 'formSubjectLabel', e.target.value)}
                            className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Etiqueta Missatge</label>
                          <input
                            type="text"
                            value={localConfig.contact.formMessageLabel}
                            onChange={(e) => handleChange('contact', 'formMessageLabel', e.target.value)}
                            className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Text Botó</label>
                          <input
                            type="text"
                            value={localConfig.contact.formButtonText}
                            onChange={(e) => handleChange('contact', 'formButtonText', e.target.value)}
                            className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-secondary outline-none"
                          />
                        </div>
                    </div>
                  </div>

                </div>

                {/* Navbar Section */}
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gray-400"></div>
                  <h3 className="font-serif text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined">menu</span>
                    Navegació
                  </h3>
                  <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Text Botó Reserva</label>
                      <input
                        type="text"
                        value={localConfig.navbar.reserveButtonText}
                        onChange={(e) => handleChange('navbar', 'reserveButtonText', e.target.value)}
                        className="block w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-gray-500 focus:ring-1 focus:ring-gray-500 outline-none"
                      />
                  </div>
                </div>
             </div>
          )}

          {/* --- MESSAGES TAB --- */}
          {activeTab === 'messages' && (
             <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
                {loadingMessages ? (
                   <div className="flex justify-center items-center py-20">
                     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                   </div>
                ) : messages.length === 0 ? (
                   <div className="text-center py-20 bg-white rounded shadow-sm border border-gray-200">
                     <span className="material-symbols-outlined text-6xl text-gray-200 mb-4">inbox</span>
                     <p className="text-gray-500 font-serif text-xl">No tens missatges nous.</p>
                   </div>
                ) : (
                   messages.map((msg) => (
                     <div 
                        key={msg.id} 
                        className={`bg-white p-6 rounded shadow-sm border-l-4 transition-all hover:shadow-md ${msg.read ? 'border-gray-200 opacity-70' : 'border-primary'}`}
                     >
                       <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-bold text-lg text-secondary flex items-center gap-2">
                               {msg.name}
                               {!msg.read && <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>}
                            </h4>
                            <div className="text-xs text-gray-400 font-mono flex gap-4 mt-1">
                               <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">calendar_today</span> {new Date(msg.date).toLocaleDateString()}</span>
                               <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">schedule</span> {new Date(msg.date).toLocaleTimeString()}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                             {!msg.read && (
                               <button 
                                 onClick={() => handleMarkAsRead(msg.id)}
                                 className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                                 title="Marcar com llegit"
                               >
                                 <span className="material-symbols-outlined text-xl">mark_email_read</span>
                               </button>
                             )}
                             <button 
                               onClick={() => handleDeleteMessage(msg.id)}
                               className="p-2 text-red-400 hover:bg-red-50 hover:text-red-600 rounded transition-colors"
                               title="Esborrar missatge"
                             >
                               <span className="material-symbols-outlined text-xl">delete</span>
                             </button>
                          </div>
                       </div>
                       
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 bg-gray-50 p-3 rounded text-sm">
                          <div>
                             <span className="block text-xs font-bold uppercase text-gray-400">Email</span>
                             <a href={`mailto:${msg.email}`} className="text-primary hover:underline">{msg.email}</a>
                          </div>
                          <div>
                             <span className="block text-xs font-bold uppercase text-gray-400">Telèfon</span>
                             <a href={`tel:${msg.phone}`} className="text-gray-700 hover:text-primary">{msg.phone || '-'}</a>
                          </div>
                          <div className="md:col-span-2">
                             <span className="block text-xs font-bold uppercase text-gray-400">Assumpte</span>
                             <span className="text-gray-700">{msg.subject || 'Sense assumpte'}</span>
                          </div>
                       </div>

                       <div className="bg-white border border-gray-100 p-4 rounded font-serif italic text-gray-600">
                          "{msg.message}"
                       </div>
                     </div>
                   ))
                )}
             </div>
          )}

        </div>

        {/* Footer Actions (Only for Config) */}
        {activeTab === 'config' && (
          <div className="p-4 border-t border-gray-200 bg-beige shrink-0 flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded shadow-sm text-sm font-bold uppercase tracking-wider text-gray-700 bg-white hover:bg-gray-50 transition-colors"
            >
              Cancel·lar
            </button>
            <button
              onClick={handleSave}
              className="px-8 py-3 border border-transparent rounded shadow-lg text-sm font-bold uppercase tracking-wider text-white bg-primary hover:bg-accent transition-all transform hover:-translate-y-1"
            >
              Guardar Canvis
            </button>
          </div>
        )}
        
        {/* Footer for Messages (Close only) */}
        {activeTab === 'messages' && (
           <div className="p-4 border-t border-gray-200 bg-beige shrink-0 flex justify-end gap-3">
             <button
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded shadow-sm text-sm font-bold uppercase tracking-wider text-gray-700 bg-white hover:bg-gray-50 transition-colors"
            >
              Tancar
            </button>
           </div>
        )}

      </div>
    </div>
  );
};

export default AdminPanel;