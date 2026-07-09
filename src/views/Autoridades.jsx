// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { User, Pencil, X, Mail } from 'lucide-react';
import { AutoridadesService } from '../services/autoridades.service';

export const Autoridades = ({ userRole }) => {
  const currentRole = userRole || 'admin';
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('rector'); 
  const [editingItem, setEditingItem] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => { cargarDatos(); }, []);

  const getFullImageUrl = (url) => {
    if (!url) return null;
    if (url.startsWith('http')) return url;
    const baseUrl = 'http://127.0.0.1:8000';
    // Añadimos un query param para evitar cache
    const cleanUrl = `${baseUrl}${url.startsWith('/') ? '' : '/'}${url}`;
    return `${cleanUrl}?t=${new Date().getTime()}`;
  };

  const cargarDatos = async () => {
    try {
      setLoading(true);
      const data = await AutoridadesService.getAll();
      const dataArray = Array.isArray(data) ? data : [];

      const datosFormateados = dataArray.map(au => ({
        id: au.id,
        nombres: au.nombres || '',
        apellidos: au.apellidos || '',
        name: au.nombre_completo || `${au.nombres} ${au.apellidos}`,
        role: au.cargo_display || au.cargo,
        role_code: au.cargo?.toLowerCase(),
        title: au.titulo_autoridad,
        email: au.email,
        image: getFullImageUrl(au.foto_url || au.foto || au.fotografia),
        bio: au.biografia, // Intentamos cargar la que venga
        orden: au.orden || 99
      })).sort((a, b) => a.orden - b.orden);

      // --- CRÍTICO: Carga de Biografías detalladas para Rector y Vicerrector ---
      const promesasDetalles = datosFormateados.map(async (m) => {
        if (m.role_code === 'rector' || m.role_code === 'vicerrector') {
          try {
            const detalle = await AutoridadesService.getById(m.id);
            return { ...m, bio: detalle.biografia || m.bio };
          } catch (e) { return m; }
        }
        return m;
      });

      const datosCompletos = await Promise.all(promesasDetalles);
      setTeam(datosCompletos);
      
    } catch (error) {
      console.error("Error al cargar autoridades:", error);
    } finally {
      setLoading(false);
    }
  };

  const jerarquiaSuperior = team.filter(m => m.orden >= 1 && m.orden <= 3);
  const rectorData = team.find(m => m.role_code === 'rector');
  const vicerrectorData = team.find(m => m.role_code === 'vicerrector');
  const consejoRegentes = team.filter(m => m.role_code === 'consejo_regentes');

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-[var(--color-primary)]">Cargando...</div>;

  const renderTabContent = () => {
    const activeMember = activeTab === 'rector' ? rectorData : activeTab === 'vicerrector' ? vicerrectorData : null;

    if (activeTab === 'consejo' ) {
      return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-6">
          {consejoRegentes.map(member => (
            <div key={member.id} className="text-center group">
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-gray-200 mb-3 shadow-md">
                 <img 
                    src={member.image} 
                    className="w-full h-full object-cover" 
                    alt={member.name}
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=2C3E50&color=fff`; }} 
                  />
              </div>
              <p className="text-sm font-bold text-[var(--color-primary)] leading-tight">{member.name}</p>
            </div>
          ))}
        </div>
      );
    }

    if (activeMember) {
      return (
        <div className="flex flex-col lg:flex-row gap-10 items-start py-6 animate-in fade-in duration-500">
          <div className="w-full lg:w-1/3 aspect-[3/4] rounded-xl overflow-hidden shadow-2xl bg-gray-200">
            <img 
              src={activeMember.image} 
              className="w-full h-full object-cover" 
              alt={activeMember.name}
              onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(activeMember.name)}&size=512`; }}
            />
          </div>
          <div className="w-full lg:w-2/3">
            <h3 className="text-3xl font-bold text-[var(--color-primary)] mb-1">{activeMember.name}</h3>
            <p className="text-[var(--color-secondary)] font-bold mb-6 text-lg uppercase tracking-tight">{activeMember.title}</p>
            <div className="text-gray-600 leading-relaxed text-justify whitespace-pre-line text-base">
              {activeMember.bio || "Biografía en proceso de actualización."}
            </div>
          </div>
        </div>
      );
    }
    return <div className="py-20 text-center text-gray-400">Seleccione una sección superior.</div>;
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pb-20 font-sans text-gray-800">
      <div className="py-10 border-b border-gray-100/10">
        <div className="container mx-auto px-4 flex items-center">
          <div className="h-8 w-1.5 mr-4 rounded-full bg-[var(--color-secondary)]"></div>
          <h1 className="text-4xl font-bold text-[var(--color-primary)] uppercase tracking-tight">Autoridades</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16">
        {/* Órgano Colegiado Superior - Círculos */}
        <div className="text-center mb-24">
          <h2 className="text-2xl font-bold mb-16 text-[var(--color-primary)] uppercase tracking-widest border-b-2 border-gray-100 w-fit mx-auto pb-2">Órgano Colegiado Superior</h2>
          <div className="flex flex-wrap justify-center gap-12 lg:gap-24">
            {jerarquiaSuperior.map((member) => (
              <div key={member.id} className="flex flex-col items-center w-52 group relative">
                {currentRole === 'admin' && (
                  <button 
                    onClick={() => setEditingItem(member)} 
                    className="absolute top-0 right-6 z-20 bg-yellow-400 p-2 rounded-full text-white shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                  >
                    <Pencil size={14}/>
                  </button>
                )}
                <div className="w-40 h-40 rounded-full border-2 border-dashed p-1.5 mb-6 border-[var(--color-secondary)] flex items-center justify-center group-hover:rotate-6 transition-transform">
                  <div className="w-full h-full rounded-full bg-gray-100 overflow-hidden shadow-xl border-4 border-white">
                    <img 
                      src={member.image} 
                      className="w-full h-full object-cover" 
                      alt={member.name}
                      onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=random&color=fff`; }} 
                    />
                  </div>
                </div>
                <h3 className="font-bold text-lg text-[var(--color-primary)] mb-1 leading-tight">{member.name}</h3>
                <p className="text-[12px] uppercase text-[var(--color-secondary)] font-extrabold mb-3 tracking-tighter">{member.role}</p>
                {/* Correo sin fondo blanco, integrado al diseño */}
                <div className="flex items-center text-[11px] text-gray-500 font-medium">
                  <Mail size={12} className="mr-2 text-[var(--color-secondary)]" />
                  {member.email}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cuadro de Información - Fondo adaptado */}
        <div className="max-w-6xl mx-auto bg-transparent border border-gray-200/50 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm">
          {/* Tabs Header */}
          <div className="flex border-b border-gray-200 bg-white/30">
            {[
              { id: 'rector', label: 'RECTORADO' },
              { id: 'vicerrector', label: 'VICERRECTORADO' },
              { id: 'consejo', label: 'CONSEJO DE REGENTES' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-6 text-xs font-black tracking-[0.2em] transition-all ${
                  activeTab === tab.id 
                  ? 'bg-white text-[var(--color-secondary)] border-b-4 border-[var(--color-secondary)] shadow-inner' 
                  : 'text-gray-400 hover:text-[var(--color-primary)] hover:bg-white/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tabs Content */}
          <div className="p-8 lg:p-16 bg-white/40">
            {renderTabContent()}
          </div>
        </div>
      </div>

      {/* Modal Editar */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden">
            <div className="bg-[var(--color-primary)] p-5 flex justify-between items-center text-white">
              <span className="font-bold uppercase tracking-widest text-sm">Actualizar Información</span>
              <button onClick={() => setEditingItem(null)} className="hover:rotate-90 transition-transform"><X /></button>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <input className="w-full border-b-2 border-gray-100 p-3 outline-none focus:border-[var(--color-secondary)] transition-colors" placeholder="Nombres" value={editingItem.nombres} onChange={e=>setEditingItem({...editingItem, nombres: e.target.value})} />
                <input className="w-full border-b-2 border-gray-100 p-3 outline-none focus:border-[var(--color-secondary)] transition-colors" placeholder="Apellidos" value={editingItem.apellidos} onChange={e=>setEditingItem({...editingItem, apellidos: e.target.value})} />
              </div>
              <textarea className="w-full border-2 border-gray-100 p-4 rounded-2xl h-48 outline-none focus:border-[var(--color-secondary)] text-gray-600 text-sm leading-relaxed" placeholder="Biografía detallada..." value={editingItem.bio} onChange={e=>setEditingItem({...editingItem, bio: e.target.value})} />
              <button 
                disabled={isSaving}
                onClick={async () => {
                  setIsSaving(true);
                  try {
                    await AutoridadesService.update(editingItem.id, editingItem);
                    setEditingItem(null);
                    cargarDatos();
                  } catch (e) { alert("Error al guardar"); }
                  finally { setIsSaving(false); }
                }} 
                className={`w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-white shadow-lg transition-all ${isSaving ? 'bg-gray-400' : 'bg-[var(--color-secondary)] hover:brightness-110 active:scale-95'}`}
              >
                {isSaving ? "Procesando..." : "Confirmar Cambios"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};