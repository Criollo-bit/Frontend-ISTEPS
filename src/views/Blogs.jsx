import React, { useState } from 'react';
import { Clock, FlaskConical, FileText, Download, ArrowRight, BookOpen, Pencil, Trash2, Plus, X, Save, Upload, Image as ImageIcon } from 'lucide-react';

const ICON_MAP = { FlaskConical: <FlaskConical size={24} />, BookOpen: <BookOpen size={24} />, FileText: <FileText size={24} /> };

export const Blogs = ({ userRole }) => {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "Impacto de la Economía Popular", time: "5 min", desc: "Análisis sobre cooperativas...", image: null, iconName: "FlaskConical" },
    { id: 2, title: "Nuevas Metodologías Educativas", time: "8 min", desc: "Herramientas digitales...", image: null, iconName: "BookOpen" },
    { id: 3, title: "Seguridad Ciudadana", time: "6 min", desc: "Estrategias de prevención...", image: null, iconName: "FileText" }
  ]);

  const [editingItem, setEditingItem] = useState(null);

  const handleAddNew = () => setEditingItem({ id: Date.now(), title: '', time: '5 min', desc: '', image: null, iconName: 'FileText', mode: 'add' });
  const handleEdit = (blog) => setEditingItem({ ...blog, mode: 'edit' });
  const handleDelete = (id) => { if(window.confirm("¿Eliminar?")) setBlogs(blogs.filter(b => b.id !== id)); };
  const handleFileUpload = (e) => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onloadend = () => setEditingItem({ ...editingItem, image: r.result }); r.readAsDataURL(f); } };
  const handleSave = () => {
    if (editingItem.mode === 'add') { const { mode, ...newItem } = editingItem; setBlogs([newItem, ...blogs]); } 
    else { setBlogs(blogs.map(b => b.id === editingItem.id ? { ...editingItem, mode: undefined } : b)); }
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-16 relative animate-fade-in-up transition-colors duration-500">
      
      {/* MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up text-gray-800">
            <div className="bg-gray-800 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><Pencil size={18}/> {editingItem.mode === 'add' ? 'Nuevo' : 'Editar'}</h3>
              <button onClick={() => setEditingItem(null)} className="hover:text-red-400"><X /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="w-full h-40 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center relative group overflow-hidden">
                  {editingItem.image ? <img src={editingItem.image} className="w-full h-full object-cover" alt="Preview" /> : <ImageIcon className="text-gray-400"/>}
                  <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={handleFileUpload} />
              </div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Título</label><input type="text" value={editingItem.title} onChange={e => setEditingItem({...editingItem, title: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
              <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Tiempo</label><input type="text" value={editingItem.time} onChange={e => setEditingItem({...editingItem, time: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Icono</label><select value={editingItem.iconName} onChange={e => setEditingItem({...editingItem, iconName: e.target.value})} className="w-full border p-2 rounded text-sm"><option value="FlaskConical">Ciencia</option><option value="BookOpen">Libro</option><option value="FileText">Doc</option></select></div>
              </div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Descripción</label><textarea rows={4} value={editingItem.desc} onChange={e => setEditingItem({...editingItem, desc: e.target.value})} className="w-full border p-2 rounded text-sm resize-none"/></div>
              <button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 mt-4 shadow-lg"><Save size={20} /> Guardar</button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16 relative group">
          {userRole === 'admin' && <div className="absolute top-0 right-0 md:right-20"><button onClick={handleAddNew} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 transition flex items-center gap-2 shadow-md"><Plus size={18}/> Nuevo</button></div>}
          <h2 className="text-4xl font-black mb-4 uppercase tracking-tight" style={{ color: 'var(--color-primary)' }}>Blogs y <span style={{ color: 'var(--color-accent)' }}>Artículos</span></h2>
          <div className="h-1 w-24 mx-auto rounded-full mb-6" style={{ backgroundColor: 'var(--color-accent)' }}></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">Explora nuestros artículos de investigación y análisis.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="bg-[var(--color-bg)] rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-200/20 flex flex-col h-full relative">
              {userRole === 'admin' && (
                <div className="absolute top-2 right-2 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(blog)} className="bg-yellow-400 p-1.5 rounded-full text-white shadow hover:scale-110"><Pencil size={14}/></button>
                    <button onClick={() => handleDelete(blog.id)} className="bg-red-500 p-1.5 rounded-full text-white shadow hover:scale-110"><Trash2 size={14}/></button>
                </div>
              )}
              <div className="h-48 overflow-hidden relative bg-gray-200">
                {blog.image ? <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" /> : <div className="w-full h-full flex items-center justify-center text-gray-400"><ImageIcon size={48} /></div>}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-lg leading-tight transition-colors pr-2" style={{ color: 'var(--color-primary)' }}>{blog.title}</h3>
                  <div className="text-gray-400">{ICON_MAP[blog.iconName] || <FileText size={24}/>}</div>
                </div>
                <div className="flex items-center text-xs text-gray-400 mb-4"><Clock size={14} className="mr-1" /><span>{blog.time}</span></div>
                <p className="text-sm text-gray-500 mb-6 leading-relaxed flex-grow">{blog.desc}</p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100/10 mt-auto">
                  <button className="font-bold text-xs uppercase tracking-wider flex items-center hover:underline" style={{ color: 'var(--color-accent)' }}>Leer más <ArrowRight size={14} className="ml-1" /></button>
                  <button className="font-bold text-xs uppercase tracking-wider flex items-center hover:underline" style={{ color: 'var(--color-accent)' }}>Descargar <Download size={14} className="ml-1" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};