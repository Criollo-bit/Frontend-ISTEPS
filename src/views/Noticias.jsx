import React, { useState, useEffect } from 'react';
import { Pencil, Trash2, Plus, X, Save, Upload, Image as ImageIcon, Calendar, ArrowLeft, ChevronRight } from 'lucide-react';
import { noticiaService } from '../services/noticia.service';

export const Noticias = ({ userRole }) => {
  const [newsList, setNewsList] = useState([]);
  const [featuredNews, setFeaturedNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedNews, setSelectedNews] = useState(null); 
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [listData, featuredData] = await Promise.all([
        noticiaService.getNoticias(),
        noticiaService.getDestacada()
      ]);
      setNewsList(Array.isArray(listData) ? listData : listData.results || []);
      setFeaturedNews(featuredData);
    } catch (err) {
      console.error("Error cargando noticias", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      Object.keys(editingItem).forEach(key => {
        if (editingItem[key] !== null && key !== 'mode') {
          formData.append(key, editingItem[key]);
        }
      });
      await noticiaService.create(formData);
      setEditingItem(null);
      loadData();
    } catch (error) {
      alert("Error al guardar noticia");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar noticia?")) {
      await noticiaService.delete(id);
      loadData();
    }
  };

  // RENDERIZADOR DETALLE (FORMATO 1 - IMAGEN PROPORCIONAL)
  const NoticiaDetalle = ({ noticia }) => (
    <div className="min-h-screen bg-white animate-fade-in pb-20 font-sans">
      {/* Barra Superior de Navegación */}
      <div className="border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-md z-30">
        <div className="container mx-auto max-w-4xl px-6 py-4 flex items-center gap-4">
          <button  
            onClick={() => setSelectedNews(null)}
            className="p-2 rounded-full hover:bg-gray-100 text-[#427A7C] transition-all"
          >
            <ArrowLeft size={24} />
          </button>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Volver a Actualidad</span>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-6 pt-12">
        {/* Encabezado: Título y Fecha */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-[#002B5B] leading-tight mb-4">
            {noticia.titulo}
          </h1>
          <div className="flex items-center gap-2 text-[#427A7C] font-bold text-xs uppercase tracking-widest">
            <Calendar size={14} />
            {new Date(noticia.fecha_publicacion).toLocaleDateString()}
          </div>
        </div>

        {/* IMAGEN DE PORTADA (Ajustada al ancho del texto, no gigante) */}
        <div className="mb-10 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
          <img 
            src={noticia.imagen_url || '/placeholder.jpg'} 
            className="w-full h-auto max-h-[500px] object-cover" 
            alt="Portada Noticia" 
          />
        </div>

        {/* CUERPO DE LA NOTICIA (Formato 1) */}
        <div className="prose prose-teal max-w-none">
          {noticia.texto_principal && (
            <p className="text-lg text-gray-700 leading-relaxed mb-10 text-justify font-medium border-l-4 border-[#427A7C] pl-6 italic">
              {noticia.texto_principal}
            </p>
          )}
          
          {noticia.subtitulo_1 && (
            <h3 className="text-xl font-black mb-4 uppercase" style={{ color: '#427A7C' }}>
              {noticia.subtitulo_1}
            </h3>
          )}
          {noticia.texto_1 && (
            <p className="text-gray-600 leading-relaxed mb-10 text-justify">
              {noticia.texto_1}
            </p>
          )}

          {noticia.subtitulo_2 && (
            <h3 className="text-xl font-black mb-4 uppercase" style={{ color: '#427A7C' }}>
              {noticia.subtitulo_2}
            </h3>
          )}
          {noticia.texto_2 && (
            <p className="text-gray-600 leading-relaxed mb-12 text-justify">
              {noticia.texto_2}
            </p>
          )}
        </div>
        
        {/* Botón para abrir PDF si existe */}
        {noticia.archivo_pdf && (
          <div className="mt-12 p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <h4 className="font-bold text-[#002B5B] text-sm uppercase">Documento Adjunto</h4>
              <p className="text-xs text-gray-500">Descarga la nota de prensa o documento oficial.</p>
            </div>
            <button 
              onClick={() => window.open(noticia.archivo_pdf, '_blank')}
              className="bg-[#427A7C] text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition shadow-lg"
            >
              Ver PDF Oficial
            </button>
          </div>
        )}
      </div>
    </div>
  );

  if (selectedNews) return <NoticiaDetalle noticia={selectedNews} />;

  return (
    <div className="min-h-screen bg-[#FBFBFB] py-12 transition-all font-sans">
      {/* MODAL ADMIN (Mantiene funcionalidad de campos Formato 1) */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="bg-[#002B5B] p-4 flex justify-between items-center text-white sticky top-0 z-10">
              <h3 className="font-bold flex items-center gap-2"><Plus size={18}/> Crear Noticia (Formato 1)</h3>
              <button onClick={() => setEditingItem(null)} className="hover:text-red-400"><X /></button>
            </div>
            <div className="p-8 space-y-4">
               <input type="text" placeholder="Título" className="w-full border p-3 rounded-xl outline-none focus:border-[#427A7C]" onChange={e => setEditingItem({...editingItem, titulo: e.target.value})} />
               <textarea placeholder="Resumen para el listado" className="w-full border p-3 rounded-xl h-24 resize-none" onChange={e => setEditingItem({...editingItem, resumen: e.target.value})} />
               <div className="border-2 border-dashed border-gray-200 p-4 rounded-xl text-center">
                  <label className="cursor-pointer text-sm text-gray-500 flex flex-col items-center">
                    <Upload className="mb-2 text-[#427A7C]"/> Subir Imagen de Portada
                    <input type="file" className="hidden" onChange={e => setEditingItem({...editingItem, imagen_portada: e.target.files[0]})} />
                  </label>
               </div>
               <textarea placeholder="Texto Principal (Lead)" className="w-full border p-3 rounded-xl" onChange={e => setEditingItem({...editingItem, texto_principal: e.target.value})} />
               <div className="bg-gray-50 p-4 rounded-xl space-y-4">
                 <input type="text" placeholder="Subtítulo 1" className="w-full border p-2 rounded font-bold text-[#427A7C]" onChange={e => setEditingItem({...editingItem, subtitulo_1: e.target.value})} />
                 <textarea placeholder="Cuerpo de texto 1" className="w-full border p-2 rounded text-sm" onChange={e => setEditingItem({...editingItem, texto_1: e.target.value})} />
               </div>
               <button onClick={handleSave} className="w-full bg-[#3d5a32] text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#2d4325] transition-colors">Publicar Noticia</button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex justify-between items-end mb-16 border-b border-gray-200 pb-8">
          <div>
            <h2 className="text-4xl font-black text-[#002B5B] uppercase tracking-tighter">Actualidad Institucional<span className="text-[#427A7C]">.</span></h2>
            <p className="text-gray-400 text-sm mt-2 font-medium uppercase tracking-widest text-[10px]">Portal de Noticias ISTEPS</p>
          </div>
          {userRole === 'admin' && <button onClick={() => setEditingItem({})} className="bg-[#3d5a32] text-white px-6 py-3 rounded-xl font-black uppercase text-xs tracking-widest shadow-xl hover:scale-105 transition"><Plus size={18}/> Nueva Noticia</button>}
        </div>

        {loading ? (
          <div className="text-center py-20 animate-pulse text-gray-400 font-bold uppercase tracking-widest text-xs">Sincronizando Actualidad...</div>
        ) : (
          <div className="grid grid-cols-1 gap-16">
            {/* DESTACADA */}
            {featuredNews && (
              <div 
                onClick={() => setSelectedNews(featuredNews)}
                className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group cursor-pointer h-[550px]"
              >
                <img src={featuredNews.imagen_url} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Hero" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002B5B] via-black/10 to-transparent"></div>
                <div className="absolute bottom-0 p-12 text-white w-full">
                  <span className="bg-[#427A7C] text-[10px] font-black uppercase px-4 py-1.5 rounded-full mb-6 inline-block tracking-[0.2em] shadow-lg">Noticia Destacada</span>
                  <h3 className="text-4xl font-black mb-4 leading-none group-hover:text-[#427A7C] transition-colors uppercase tracking-tighter max-w-4xl">{featuredNews.titulo}</h3>
                  <p className="text-gray-200 line-clamp-2 max-w-3xl text-base font-medium opacity-90">{featuredNews.resumen}</p>
                </div>
              </div>
            )}

            {/* LISTADO HORIZONTAL */}
            <div className="space-y-12">
              <h4 className="text-[#002B5B] font-black uppercase text-xs tracking-[0.4em] mb-8 flex items-center gap-4">
                Últimas Novedades <div className="h-px bg-gray-200 flex-1"></div>
              </h4>
              
              <div className="grid grid-cols-1 gap-12">
                {newsList.filter(n => n.id !== featuredNews?.id).map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => setSelectedNews(item)}
                    className="flex flex-col md:flex-row gap-8 group cursor-pointer"
                  >
                    <div className="w-full md:w-80 h-52 shrink-0 rounded-[1.5rem] overflow-hidden shadow-lg border border-gray-100">
                      <img src={item.imagen_url} alt="Thumbnail" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>

                    <div className="flex flex-col justify-center flex-1">
                      <div className="flex items-center gap-3 mb-3">
                         <Calendar size={14} className="text-[#427A7C]" />
                         <span className="text-[10px] font-black text-[#427A7C] uppercase tracking-widest">{new Date(item.fecha_publicacion).toLocaleDateString()}</span>
                      </div>
                      <h4 className="font-black text-[#002B5B] text-xl leading-tight group-hover:text-[#427A7C] transition-colors line-clamp-2 uppercase tracking-tight mb-3">
                        {item.titulo}
                      </h4>
                      <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 text-justify font-medium mb-4">
                        {item.resumen}
                      </p>
                      <button className="flex items-center gap-2 text-[10px] font-black text-[#002B5B] uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                        Leer Noticia Completa <ChevronRight size={14} className="text-[#427A7C]" />
                      </button>
                    </div>

                    {userRole === 'admin' && (
                      <div className="flex md:flex-col gap-2 justify-center border-l pl-6 border-gray-100">
                        <button onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }} className="p-2 text-red-400 hover:bg-red-50 rounded-full transition-colors"><Trash2 size={18}/></button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};