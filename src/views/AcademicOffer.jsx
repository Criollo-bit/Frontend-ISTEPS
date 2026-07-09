// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Award, ChevronDown, Gift, Eye, ArrowRight, BookOpen, Pencil, Trash2, Plus, X, Save } from 'lucide-react';
import { OfertaService } from '../services/oferta.service'; 

export const AcademicOffer = ({ onSelectCareer, viewCounts, userRole }) => { 
  const [activeSection, setActiveSection] = useState('academic');
  const toggleSection = (section) => setActiveSection(activeSection === section ? null : section);
  const [loading, setLoading] = useState(true);

  const [offerData, setOfferData] = useState({
    careers: [], 
    courses: [   // Emulados (Educación Continua)
      { id: 'curso_excel', title: 'Excel para Negocios', desc: 'Automatiza tus tareas y gestiona datos.', type: 'Curso Gratuito' },
      { id: 'curso_marketing', title: 'Marketing Digital Básico', desc: 'Aprende a vender tus ideas en redes sociales.', type: 'Curso Gratuito' },
      { id: 'curso_liderazgo', title: 'Liderazgo Comunitario', desc: 'Herramientas para guiar equipos.', type: 'Curso Gratuito' },
    ]
  });

  const [editingItem, setEditingItem] = useState(null);

  // Carga de datos desde el Backend
  useEffect(() => {
    const cargarCarreras = async () => {
      setLoading(true);
      const dataBackend = await OfertaService.getAll();
      
      const carrerasFormateadas = dataBackend.map(curso => ({
          ...curso, // <--- MANTIENE EL ID REAL (UUID), IMAGEN Y MALLA PARA EL DETALLE
          id: curso.id,
          title: curso.titulo,
          desc: curso.descripcion || 'Sin descripción disponible.',
      }));

      setOfferData(prev => ({ ...prev, careers: carrerasFormateadas }));
      setLoading(false);
    };
    cargarCarreras();
  }, []);

  // --- LÓGICA DE EDICIÓN (ADMIN) ---
  const handleEdit = (type, item) => setEditingItem({ type, mode: 'edit', ...item });
  const handleAdd = (type) => setEditingItem({ type, mode: 'add', id: `new_${Date.now()}`, title: '', desc: '' });
  const handleDelete = (type, id) => { if (window.confirm("¿Eliminar?")) { const listKey = type === 'career' ? 'careers' : 'courses'; setOfferData({ ...offerData, [listKey]: offerData[listKey].filter(c => c.id !== id) }); } };
  
  const handleSave = () => {
    const listKey = editingItem.type === 'career' ? 'careers' : 'courses';
    const currentList = [...offerData[listKey]];
    if (editingItem.mode === 'add') {
      const newItem = { id: editingItem.id, title: editingItem.title, desc: editingItem.desc };
      setOfferData({ ...offerData, [listKey]: [...currentList, newItem] });
    } else {
      const updatedList = currentList.map(item => item.id === editingItem.id ? { ...item, title: editingItem.title, desc: editingItem.desc } : item);
      setOfferData({ ...offerData, [listKey]: updatedList });
    }
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[var(--color-bg)] transition-colors duration-500">
      
      {/* --- MODAL DE EDICIÓN (ADMIN) --- */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[var(--color-bg)] rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up text-gray-800">
            <div className="bg-gray-800 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><Pencil size={18}/> {editingItem.mode === 'add' ? 'Agregar' : 'Editar'}</h3>
              <button onClick={() => setEditingItem(null)} className="hover:text-red-400"><X /></button>
            </div>
            <div className="p-6 space-y-4">
              <div><label className="text-xs font-bold text-gray-500 uppercase">Título</label><input type="text" value={editingItem.title} onChange={(e) => setEditingItem({...editingItem, title: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Descripción</label><textarea rows={6} value={editingItem.desc} onChange={(e) => setEditingItem({...editingItem, desc: e.target.value})} className="w-full border p-2 rounded text-sm resize-none"/></div>
              <button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 mt-4 shadow-lg"><Save size={20} /> Guardar (Solo UI)</button>
              <p className="text-xs text-center text-red-500">*La edición real debe hacerse desde el Django Admin</p>
            </div>
          </div>
        </div>
      )}

      {/* Fondos Decorativos */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40rem] h-[40rem] bg-[var(--color-primary)] rounded-full blur-3xl mix-blend-multiply opacity-5"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40rem] h-[40rem] bg-[var(--color-secondary)] rounded-full blur-3xl mix-blend-multiply opacity-5"></div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl py-16 relative z-10">
        
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tight" style={{ color: 'var(--color-primary)' }}>
            Tu Futuro <span className="relative inline-block"><span className="relative z-10" style={{ color: 'var(--color-secondary)' }}>Empieza Aquí</span></span>
          </h2>
          <p className="text-gray-500 text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed">
            Elige tu camino hacia el éxito. ¿Buscas un título profesional de tercer nivel o potenciar habilidades específicas con cursos rápidos?
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">

          {/* SECCIÓN 1: CARRERAS (Conectado al Backend) */}
          <div className="transform transition-all duration-300">
            <button onClick={() => toggleSection('academic')} className={`w-full text-left p-0 rounded-3xl shadow-xl transition-all duration-300 bg-[var(--color-bg)] border border-gray-200/20 overflow-hidden group relative ${activeSection === 'academic' ? 'ring-4 shadow-2xl' : 'hover:shadow-2xl hover:-translate-y-1'}`} style={{ '--tw-ring-color': 'var(--color-primary)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-3 transition-all duration-300 group-hover:w-4 bg-[var(--color-primary)]"></div>
              <div className="p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 pl-10 relative z-10">
                <div className="flex items-center gap-6 flex-1">
                  <div className="p-5 rounded-2xl transition-colors duration-500 shadow-sm bg-gray-100/10 text-[var(--color-primary)] group-hover:text-white group-hover:bg-[var(--color-primary)]"><Award size={48} strokeWidth={1.5} /></div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold transition-colors" style={{ color: 'var(--color-primary)' }}>Oferta Académica</h3>
                    <span className="text-sm font-medium opacity-70 block mb-2" style={{ color: 'var(--color-secondary)' }}>Carreras de 3er Nivel</span>
                    <p className="text-gray-500 text-base leading-relaxed max-w-2xl">Títulos validados por SENESCYT en 2 años.</p>
                  </div>
                </div>
                <div className={`bg-gray-100/10 p-3 rounded-full transition-transform duration-500 transform ${activeSection === 'academic' ? 'rotate-180' : ''}`}><ChevronDown size={32} className="text-gray-400" /></div>
              </div>
            </button>

            <div className={`relative transition-all duration-500 ease-in-out origin-top ${activeSection === 'academic' ? 'opacity-100 max-h-[5000px] mt-8' : 'opacity-0 max-h-0 overflow-hidden mt-0'}`}>
              
              {loading ? (
                <div className="text-center py-10 text-[var(--color-primary)] font-bold animate-pulse">Cargando carreras desde el sistema...</div>
              ) : offerData.careers.length === 0 ? (
                <div className="text-center py-10 text-gray-400 border-2 border-dashed border-gray-200/20 rounded-2xl">Aún no hay carreras disponibles en el sistema.</div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:gap-8">
                  {offerData.careers.map((career) => (
                    <div 
                      key={career.id} 
                      onClick={() => onSelectCareer(career)} // <-- DIRECTO A APP.JSX PARA QUE SE ABRA EL MODAL GLOBAL
                      className="bg-[var(--color-bg)] p-6 md:p-10 rounded-3xl border border-gray-200/20 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer group/card flex flex-col relative overflow-hidden hover:border-[var(--color-primary)]"
                    >
                      {userRole === 'admin' && (
                        <div className="absolute top-4 right-4 z-20 flex gap-2">
                          <button onClick={(e) => { e.stopPropagation(); handleEdit('career', career); }} className="bg-yellow-400 p-2 rounded-full text-white shadow hover:scale-110"><Pencil size={16}/></button>
                          <button onClick={(e) => { e.stopPropagation(); handleDelete('career', career.id); }} className="bg-red-500 p-2 rounded-full text-white shadow hover:scale-110"><Trash2 size={16}/></button>
                        </div>
                      )}

                      <div className="flex justify-between items-start mb-6">
                        <div className="p-4 rounded-2xl bg-gray-100/10 text-[var(--color-primary)] group-hover/card:scale-110 transition-transform duration-300 shadow-sm">
                          <BookOpen size={36} strokeWidth={1.5} />
                        </div>
                        <div className="flex items-center space-x-1 text-xs font-bold text-gray-500 bg-gray-100/10 px-4 py-2 rounded-full border border-gray-200/20 flex-shrink-0 shadow-sm">
                          <Eye size={16} className="mr-1.5"/><span>{viewCounts[career.id] || 0}</span>
                        </div>
                      </div>

                      <h4 className="font-bold text-2xl md:text-3xl leading-tight mb-4" style={{ color: 'var(--color-primary)' }}>
                        {career.title}
                      </h4>
                      
                      <p className="text-base text-gray-500 mb-8 leading-relaxed max-w-4xl">
                        {career.desc}
                      </p>
                      
                      <div className="pt-6 mt-auto flex items-center justify-end border-t border-gray-200/20">
                         <span className="text-sm md:text-base font-black uppercase tracking-widest flex items-center group-hover/card:translate-x-3 transition-transform duration-300" style={{ color: 'var(--color-primary)' }}>
                           Ver más detalles <ArrowRight size={20} className="ml-2" />
                         </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* SECCIÓN 2: EDUCACIÓN CONTINUA (Emulada) */}
          <div className="transform transition-all duration-300">
            <button onClick={() => toggleSection('continuous')} className={`w-full text-left p-0 rounded-3xl shadow-xl transition-all duration-300 bg-[var(--color-bg)] border border-gray-200/20 overflow-hidden group relative ${activeSection === 'continuous' ? 'ring-4 shadow-2xl' : 'hover:shadow-2xl hover:-translate-y-1'}`} style={{ '--tw-ring-color': 'var(--color-secondary)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-3 transition-all duration-300 group-hover:w-4 bg-[var(--color-secondary)]"></div>
              <div className="p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 pl-10 relative z-10">
                <div className="flex items-center gap-6 flex-1">
                  <div className="p-5 rounded-2xl transition-colors duration-500 shadow-sm relative bg-gray-100/10 text-[var(--color-secondary)] group-hover:text-white group-hover:bg-[var(--color-secondary)]"><Gift size={48} strokeWidth={1.5} /><span className="absolute top-1 right-1 -mt-1 -mr-1 w-5 h-5 bg-red-500 rounded-full border-4 border-white animate-pulse"></span></div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-2"><h3 className="text-2xl md:text-3xl font-bold transition-colors" style={{ color: 'var(--color-secondary)' }}>Educación Continua</h3><span className="text-white text-sm font-black px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider transform -rotate-2 animate-pulse hover:rotate-0 transition-transform" style={{ backgroundColor: 'var(--color-secondary)' }}>¡100% Gratis!</span></div>
                    <p className="text-gray-500 text-base leading-relaxed max-w-2xl">Cursos rápidos y prácticos.</p>
                  </div>
                </div>
                <div className={`bg-gray-100/10 p-3 rounded-full transition-transform duration-500 transform ${activeSection === 'continuous' ? 'rotate-180' : ''}`}><ChevronDown size={32} className="text-gray-400" /></div>
              </div>
            </button>

            <div className={`relative transition-all duration-500 ease-in-out origin-top ${activeSection === 'continuous' ? 'opacity-100 max-h-[3000px] mt-8' : 'opacity-0 max-h-0 overflow-hidden mt-0'}`}>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {offerData.courses.map((course) => (
                    <div key={course.id} onClick={() => userRole !== 'admin' && onSelectCareer({ ...course, isCourse: true })} className="bg-[var(--color-bg)] p-6 md:p-8 rounded-3xl border border-gray-200/20 shadow-md hover:shadow-xl transition-all cursor-pointer group/card flex flex-col h-full relative overflow-hidden hover:border-[var(--color-secondary)]">
                       <div className="absolute top-5 right-5 bg-gray-100/10 text-xs font-black px-4 py-2 rounded-full tracking-wider border border-gray-200/20 shadow-sm" style={{ color: 'var(--color-secondary)' }}>SIN COSTO</div>
                       <div className="mb-8 pr-24">
                         <h4 className="font-bold text-gray-800 text-2xl mb-3" style={{ color: 'var(--color-primary)' }}>{course.title}</h4>
                         <p className="text-base text-gray-500 leading-relaxed">{course.desc}</p>
                       </div>
                       <div className="mt-auto pt-6 flex justify-end border-t border-gray-200/20">
                         <button className="text-sm font-bold text-white px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 group-hover/card:scale-105" style={{ backgroundColor: 'var(--color-secondary)' }}>
                           Inscribirme Gratis <ArrowRight size={18} />
                         </button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};