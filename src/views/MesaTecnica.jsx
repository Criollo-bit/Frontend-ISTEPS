import React, { useState } from 'react';
import { Users, Briefcase, BookOpen, Globe, Lightbulb, Pencil, X, Save } from 'lucide-react';

const ICON_MAP = {
  Users: <Users size={60} />,
  Briefcase: <Briefcase size={60} />,
  BookOpen: <BookOpen size={60} />,
  Globe: <Globe size={60} />,
  Lightbulb: <Lightbulb size={60} />
};

export const MesaTecnica = ({ userRole }) => {
  const [content, setContent] = useState({
    headerTitle: 'Mesa Técnica',
    headerSubtitle: 'Espacio de diálogo y construcción colectiva.',
    cardIcon: 'Users',
    cardTitle: '“La educación, herramienta para mejorar las condiciones de vida”',
    cardDesc: 'El 23 de septiembre de 2021 en la ciudad de Cuenca...',
    cardList: ['Participación de actores locales.', 'Validación de pertinencia de carreras.', 'Vinculación con la sociedad.']
  });

  const [editingSection, setEditingSection] = useState(null);
  const [tempData, setTempData] = useState({});

  const handleEditClick = (section) => {
    setEditingSection(section);
    if (section === 'card') {
      setTempData({ ...content, listAsText: content.cardList.join('\n') });
    } else {
      setTempData({ ...content });
    }
  };

  const handleSave = () => {
    if (editingSection === 'header') {
      setContent({ ...content, headerTitle: tempData.headerTitle, headerSubtitle: tempData.headerSubtitle });
    } else if (editingSection === 'card') {
      const newList = tempData.listAsText.split('\n').filter(line => line.trim() !== '');
      setContent({ ...content, cardIcon: tempData.cardIcon, cardTitle: tempData.cardTitle, cardDesc: tempData.cardDesc, cardList: newList });
    }
    setEditingSection(null);
  };

  const EditButton = ({ onClick }) => {
    if (userRole !== 'admin') return null;
    return (
      <button onClick={(e) => { e.stopPropagation(); onClick(); }} className="absolute top-4 right-4 bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-full shadow-lg z-20 transition-transform hover:scale-110" title="Editar">
        <Pencil size={18} className="text-black/70" />
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pb-20 animate-fade-in-up relative transition-colors duration-500">
      
      {/* --- MODAL DE EDICIÓN --- */}
      {editingSection && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up text-gray-800">
            <div className="bg-gray-800 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><Pencil size={18}/> Editar {editingSection === 'header' ? 'Encabezado' : 'Contenido'}</h3>
              <button onClick={() => setEditingSection(null)} className="hover:text-red-400"><X /></button>
            </div>
            
            <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {editingSection === 'header' && (
                <>
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Título</label><input type="text" value={tempData.headerTitle} onChange={(e) => setTempData({...tempData, headerTitle: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none"/></div>
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Subtítulo</label><input type="text" value={tempData.headerSubtitle} onChange={(e) => setTempData({...tempData, headerSubtitle: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none"/></div>
                </>
              )}

              {editingSection === 'card' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                      <div><label className="text-xs font-bold text-gray-500 uppercase">Icono</label><select value={tempData.cardIcon} onChange={(e) => setTempData({...tempData, cardIcon: e.target.value})} className="w-full border p-2 rounded">{Object.keys(ICON_MAP).map(icon => <option key={icon} value={icon}>{icon}</option>)}</select></div>
                  </div>
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Título</label><input type="text" value={tempData.cardTitle} onChange={(e) => setTempData({...tempData, cardTitle: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none"/></div>
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Descripción</label><textarea rows={5} value={tempData.cardDesc} onChange={(e) => setTempData({...tempData, cardDesc: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none resize-none"/></div>
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Lista</label><textarea rows={4} value={tempData.listAsText} onChange={(e) => setTempData({...tempData, listAsText: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none bg-gray-50"/></div>
                </>
              )}

              <button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 mt-4 shadow-lg"><Save size={20} /> Guardar Cambios</button>
            </div>
          </div>
        </div>
      )}

      {/* Banner Header */}
      <div className="text-white py-16 relative group" style={{ backgroundColor: 'var(--color-primary)' }}>
        <EditButton onClick={() => handleEditClick('header')} />
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-2">{content.headerTitle}</h1>
          <p className="opacity-90">{content.headerSubtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 max-w-4xl">
        <div className="bg-[var(--color-bg)] p-10 rounded-xl shadow-lg flex flex-col md:flex-row items-center gap-8 border-t-4 border-gray-200/20 relative group" style={{ borderColor: 'var(--color-secondary)' }}>
          <EditButton onClick={() => handleEditClick('card')} />
          <div className="bg-gray-100/10 p-6 rounded-full flex-shrink-0" style={{ color: 'var(--color-primary)' }}>
            {ICON_MAP[content.cardIcon] || <Users size={60} />}
          </div>
          <div className="flex-grow">
            <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>{content.cardTitle}</h3>
            <p className="text-gray-500 mb-4 text-justify leading-relaxed">{content.cardDesc}</p>
            <ul className="list-disc list-inside text-gray-500 space-y-2">
              {content.cardList.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};