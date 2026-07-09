import React, { useState, useEffect } from 'react';
import { Search, FileText, Calendar, Pencil, Trash2, Plus, X, Save, Upload, BookOpen, ChevronRight, Download } from 'lucide-react';
import { postService } from '../services/post.service';

export const Publicaciones = ({ userRole }) => {
  const [publications, setPublications] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await postService.getPublicaciones();
      setPublications(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Error cargando publicaciones", err);
    } finally {
      setLoading(false);
    }
  };

  // Función para abrir PDF en nueva pestaña (Mismo comportamiento que Transparencia)
  const handleViewPdf = (url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      alert("El archivo PDF no está disponible.");
    }
  };

  const handleAddNew = () => setEditingItem({ 
    mode: 'add', 
    titulo: '', 
    autor_nombre_texto: '', 
    resumen: '', 
    tipo: 'publicacion', 
    estado: 'publicado',
    imagen_portada: null,
    archivo_pdf: null 
  });

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append('titulo', editingItem.titulo);
      formData.append('autor_nombre_texto', editingItem.autor_nombre_texto);
      formData.append('resumen', editingItem.resumen);
      formData.append('tipo', 'publicacion');
      formData.append('estado', 'publicado');
      
      if (editingItem.imagen_portada instanceof File) {
        formData.append('imagen_portada', editingItem.imagen_portada);
      }
      if (editingItem.archivo_pdf instanceof File) {
        formData.append('archivo_pdf', editingItem.archivo_pdf);
      }

      await postService.create(formData);
      setEditingItem(null);
      loadData();
    } catch (error) {
      console.error("Error al guardar:", error);
      alert("Error al guardar la publicación científica.");
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm("¿Seguro que desea eliminar este libro?")) {
      await postService.delete(id);
      loadData();
    }
  };

  const filteredPubs = publications.filter(pub => 
    pub.titulo.toLowerCase().includes(searchTerm.toLowerCase()) || 
    pub.autor_nombre?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const BookItem = ({ pub }) => (
    <div className="flex flex-col md:flex-row gap-8 mb-16 animate-fade-in group relative">
      <div className="hidden lg:block pt-1">
        <div className="p-2 border-2 border-dashed border-[#3d5a32]/20 rounded-lg text-[#3d5a32]/30">
           <BookOpen size={30} />
        </div>
      </div>

      <div className="flex-1">
        <h2 className="text-xl md:text-2xl font-bold text-[#002B5B] leading-tight mb-3 group-hover:text-[#3d5a32] transition-colors">
          {pub.titulo}
        </h2>
        
        <div className="flex flex-col gap-1 mb-5">
            <p className="text-sm font-bold text-gray-700">
                <span className="text-gray-400 font-medium">Autor: </span> {pub.autor_nombre}
            </p>
        </div>

        <div className="text-gray-600 text-sm leading-relaxed mb-6 text-justify italic">
          <span className="font-bold text-gray-800 not-italic">Resumen: </span>
          {pub.resumen}
        </div>

        <div className="flex items-center gap-6">
            <button 
                onClick={() => handleViewPdf(pub.archivo_pdf)}
                className="text-[#3d5a32] font-black text-xs uppercase tracking-widest flex items-center gap-1 hover:translate-x-1 transition-transform"
            >
                Leer más... <ChevronRight size={16}/>
            </button>

            {userRole === 'admin' && (
                <div className="flex gap-2 border-l pl-6 border-gray-200">
                    <button onClick={() => handleDelete(pub.id)} className="text-red-400 hover:text-red-600 transition-colors"><Trash2 size={16}/></button>
                </div>
            )}
        </div>
      </div>

      <div className="w-full md:w-44 lg:w-52 shrink-0 h-fit cursor-pointer" onClick={() => handleViewPdf(pub.archivo_pdf)}>
        <div className="relative shadow-2xl shadow-black/20 rounded-lg overflow-hidden border border-gray-100 group-hover:-translate-y-1 transition-transform duration-500">
          <img 
            src={pub.imagen_url || '/placeholder-book.jpg'} 
            className="w-full h-auto aspect-[3/4] object-cover" 
            alt={pub.titulo} 
          />
          <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-r from-black/30 to-transparent"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FBFBFB] py-16 px-6 font-sans">
      
      {/* MODAL DE SUBIDA PARA ADMIN */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden animate-fade-in-up text-gray-800">
            <div className="bg-[#002B5B] p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2 tracking-tighter"><Plus size={18}/> Nueva Publicación Científica</h3>
              <button onClick={() => setEditingItem(null)} className="hover:text-red-400"><X /></button>
            </div>
            <div className="p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Portada (JPG/PNG)</label>
                    <input type="file" accept="image/*" onChange={e => setEditingItem({...editingItem, imagen_portada: e.target.files[0]})} className="text-xs w-full border p-2 rounded-lg bg-gray-50"/>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Archivo (PDF)</label>
                    <input type="file" accept=".pdf" onChange={e => setEditingItem({...editingItem, archivo_pdf: e.target.files[0]})} className="text-xs w-full border p-2 rounded-lg bg-gray-50"/>
                  </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Título Completo</label>
                <input type="text" value={editingItem.titulo} onChange={e => setEditingItem({...editingItem, titulo: e.target.value})} className="w-full border p-3 rounded-xl text-sm focus:ring-2 focus:ring-[#3d5a32] outline-none"/>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Autores (Separados por coma)</label>
                <input type="text" value={editingItem.autor_nombre_texto} onChange={e => setEditingItem({...editingItem, autor_nombre_texto: e.target.value})} className="w-full border p-3 rounded-xl text-sm focus:ring-2 focus:ring-[#3d5a32] outline-none" placeholder="Ej: Paz Carrión, Jennifer Durazno"/>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Resumen Ejecutivo</label>
                <textarea rows={4} value={editingItem.resumen} onChange={e => setEditingItem({...editingItem, resumen: e.target.value})} className="w-full border p-3 rounded-xl text-sm focus:ring-2 focus:ring-[#3d5a32] outline-none text-justify"/>
              </div>
              <button onClick={handleSave} className="w-full bg-[#3d5a32] hover:bg-[#2d4325] text-white font-black py-4 rounded-xl flex justify-center items-center gap-2 mt-4 shadow-lg transition-all uppercase text-xs tracking-[0.2em]"><Save size={18} /> Publicar en Repositorio</button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-[#3d5a32]/10 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-1 bg-[#3d5a32]"></div>
                <span className="text-[#3d5a32] font-bold text-xs uppercase tracking-widest">Conocimiento ISTEPS</span>
            </div>
            <h2 className="text-4xl font-black text-[#002B5B] tracking-tighter uppercase">Publicaciones</h2>
            <p className="text-gray-400 text-sm mt-2">Explora nuestra producción académica y científica internacional.</p>
          </div>

          <div className="mt-6 md:mt-0 flex items-center gap-4">
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="Buscar por título o autor..." 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)} 
                    className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none text-sm w-72 shadow-sm transition-all focus:border-[#3d5a32]" 
                />
                <Search size={16} className="absolute left-3 top-3.5 text-gray-400" />
            </div>
            {userRole === 'admin' && (
                <button onClick={handleAddNew} className="bg-[#3d5a32] text-white p-3.5 rounded-xl shadow-xl hover:scale-105 transition active:scale-95">
                    <Plus size={20} />
                </button>
            )}
          </div>
        </div>

        {loading ? (
            <div className="text-center py-20 animate-pulse text-gray-400 font-bold uppercase tracking-widest text-xs">Conectando con el repositorio...</div>
        ) : (
            <div className="space-y-4">
            {filteredPubs.length > 0 ? (
                filteredPubs.map((pub) => <BookItem key={pub.id} pub={pub} />)
            ) : (
                <div className="text-center py-32 text-gray-400 border-2 border-dashed border-gray-100 rounded-3xl">
                   <BookOpen size={40} className="mx-auto mb-4 opacity-20"/>
                   <p className="uppercase tracking-[0.2em] text-[10px] font-black">No se encontraron registros en esta búsqueda</p>
                </div>
            )}
            </div>
        )}
      </div>
    </div>
  );
};