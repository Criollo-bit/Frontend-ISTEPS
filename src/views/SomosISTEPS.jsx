import React, { useState } from 'react';
import { BookOpen, GraduationCap, Users, ArrowRight, Pencil, X, Save, Star, Heart, Zap, Upload, Image as ImageIcon } from 'lucide-react';

const ICON_MAP = {
  BookOpen: <BookOpen size={40} />,
  GraduationCap: <GraduationCap size={40} />,
  Users: <Users size={40} />,
  Star: <Star size={40} />,
  Heart: <Heart size={40} />,
  Zap: <Zap size={40} />
};

export const SomosISTEPS = ({ userRole }) => {
  // --- ESTADOS DE DATOS ---
  const [heroData, setHeroData] = useState({
    title: 'Somos ISTEPS',
    desc: 'Construyendo conocimiento desde y para la economía social y solidaria.',
    bgCircleColor: 'var(--color-primary)'
  });

  const [cards, setCards] = useState([
    { id: 1, title: 'Filosofía Institucional', desc: 'Nuestra misión, visión y valores...', color: 'bg-[var(--color-primary)]', iconName: 'BookOpen', textColor: 'text-[var(--color-primary)]' },
    { id: 2, title: 'Nuestra Historia', desc: 'Un recorrido por los hitos...', color: 'bg-[var(--color-accent)]', iconName: 'GraduationCap', textColor: 'text-[var(--color-accent)]' },
    { id: 3, title: 'Modelo de Gestión', desc: 'Estructura organizativa y autoridades...', color: 'bg-[var(--color-secondary)]', iconName: 'Users', textColor: 'text-[var(--color-secondary)]' },
  ]);

  const [aboutImage, setAboutImage] = useState("https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80");
  const [editingItem, setEditingItem] = useState(null); 

  // --- FUNCIONES ---
  const handleEditClick = (type, data, index = null) => {
    if (type === 'image') setEditingItem({ type: 'image', url: aboutImage });
    else setEditingItem({ type, ...data, index });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setEditingItem({ ...editingItem, url: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (editingItem.type === 'hero') {
      setHeroData({ title: editingItem.title, desc: editingItem.desc, bgCircleColor: editingItem.bgCircleColor });
    } else if (editingItem.type === 'card') {
      const newCards = [...cards];
      newCards[editingItem.index] = { ...newCards[editingItem.index], title: editingItem.title, desc: editingItem.desc, color: editingItem.color, iconName: editingItem.iconName, textColor: editingItem.textColor };
      setCards(newCards);
    } else if (editingItem.type === 'image') {
        setAboutImage(editingItem.url);
    }
    setEditingItem(null);
  };

  const EditButton = ({ onClick }) => {
    if (userRole !== 'admin') return null;
    return (
      <button onClick={(e) => { e.stopPropagation(); onClick(); }} className="absolute top-2 right-2 bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-full shadow-lg z-50 transition-transform hover:scale-110 flex items-center justify-center" title="Editar">
        <Pencil size={16} className="text-black/70" />
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pb-20 animate-fade-in-up relative transition-colors duration-500">
      
      {/* --- MODAL DE EDICIÓN (Siempre blanco para editar cómodo) --- */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
            <div className="bg-gray-800 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2">{editingItem.type === 'image' ? <ImageIcon size={18}/> : <Pencil size={18}/>} {editingItem.type === 'image' ? 'Cambiar Imagen' : 'Editar Contenido'}</h3>
              <button onClick={() => setEditingItem(null)} className="hover:text-red-400"><X /></button>
            </div>
            
            <div className="p-6 space-y-4 text-gray-800">
              {editingItem.type !== 'image' && (
                <>
                  <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Título</label><input type="text" value={editingItem.title} onChange={(e) => setEditingItem({...editingItem, title: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none"/></div>
                  <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Descripción</label><textarea rows={3} value={editingItem.desc} onChange={(e) => setEditingItem({...editingItem, desc: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none"/></div>
                </>
              )}

              {editingItem.type === 'card' && (
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Icono</label><select value={editingItem.iconName} onChange={(e) => setEditingItem({...editingItem, iconName: e.target.value})} className="w-full border p-2 rounded">{Object.keys(ICON_MAP).map(icon => <option key={icon} value={icon}>{icon}</option>)}</select></div>
                  <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Color Fondo</label><select value={editingItem.color} onChange={(e) => setEditingItem({...editingItem, color: e.target.value})} className="w-full border p-2 rounded"><option value="bg-[var(--color-primary)]">Primario</option><option value="bg-[var(--color-secondary)]">Secundario</option><option value="bg-[var(--color-accent)]">Acento</option></select></div>
                </div>
              )}

              {editingItem.type === 'image' && (
                  <div className="space-y-4">
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition"><Upload className="mx-auto text-gray-400 mb-2" /><label className="cursor-pointer block"><span className="text-teal-600 font-bold hover:underline">Sube un archivo</span><input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} /></label></div>
                      <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">URL de la Imagen</label><input type="text" value={editingItem.url} onChange={(e) => setEditingItem({...editingItem, url: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none text-sm"/></div>
                  </div>
              )}

              <button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 mt-4 shadow-lg"><Save size={20} /> Guardar Cambios</button>
            </div>
          </div>
        </div>
      )}

      {/* 1. HERO SECTION */}
      <div className="bg-[#2C3E50] text-white py-32 relative overflow-hidden z-0 group/hero">
        <div className="absolute top-4 right-4 z-50"><EditButton onClick={() => handleEditClick('hero', heroData)} /></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full -ml-10 -mb-10 blur-3xl pointer-events-none opacity-20 transition-colors duration-500" style={{ backgroundColor: heroData.bgCircleColor }}></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">{heroData.title}</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">{heroData.desc}</p>
        </div>
      </div>

      {/* 2. TARJETAS FLOTANTES (Fondo Adaptable) */}
      <div className="container mx-auto px-4 -mt-24 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div key={card.id} className="bg-[var(--color-bg)] rounded-2xl shadow-xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-gray-200/20 relative">
              <EditButton onClick={() => handleEditClick('card', card, idx)} />
              <div className={`${card.color} p-8 flex justify-center text-white transition-all duration-300 group-hover:brightness-110 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-300">{ICON_MAP[card.iconName] || <BookOpen size={40}/>}</div>
              </div>
              <div className="p-8 text-center">
                <h3 className={`text-xl font-bold mb-4 transition-colors`} style={{ color: 'var(--color-primary)' }}>{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">{card.desc}</p>
                <span className={`inline-flex items-center ${card.textColor} font-bold text-sm uppercase tracking-wider group-hover:underline decoration-2 underline-offset-4`}>Leer Más <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform"/></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. SECCIÓN DE PROPÓSITO E IMAGEN */}
      <div className="container mx-auto px-4 mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-[var(--color-accent)] font-black uppercase tracking-widest text-xs mb-2 block">Nuestro Propósito</span>
          <h2 className="text-3xl md:text-4xl font-black mb-6 leading-tight" style={{ color: 'var(--color-primary)' }}>Formación que <br/><span style={{ color: 'var(--color-secondary)' }}>Transforma Vidas</span></h2>
          <p className="text-gray-500 mb-6 text-lg leading-relaxed">El ISTEPS no es solo un instituto tecnológico; es un ecosistema de aprendizaje vivo. Nos dedicamos a empoderar a nuestros estudiantes con herramientas prácticas.</p>
          <ul className="space-y-4 mt-8">
            {['Educación inclusiva', 'Vinculación comunitaria', 'Innovación tecnológica'].map((item, i) => (
              <li key={i} className="flex items-center text-gray-500 font-medium"><div className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: 'var(--color-secondary)' }}></div>{item}</li>
            ))}
          </ul>
        </div>
        
        <div className="relative group/image">
            <div className="absolute top-4 right-4 z-30"><EditButton onClick={() => handleEditClick('image')} /></div>
            <div className="absolute inset-0 bg-[var(--color-primary)]/10 rounded-3xl transform rotate-3 scale-105 z-0"></div>
            <div className="relative z-10 bg-white/10 rounded-2xl overflow-hidden shadow-2xl aspect-video flex items-center justify-center group border border-gray-200/20">
                {aboutImage ? (
                    <><img src={aboutImage} alt="Institucional" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-[#2C3E50]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div></>
                ) : (
                    <div className="text-gray-400 font-bold text-lg flex flex-col items-center"><span>[Sin Imagen]</span></div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};