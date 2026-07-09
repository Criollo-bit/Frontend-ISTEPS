import React, { useState, useEffect } from 'react';
import { 
  Users, Mail, Phone, Calendar, CheckCircle, Clock, 
  AlertTriangle, RefreshCw, ChevronDown, ChevronUp,
  Search, HelpCircle, MessageSquare, Info
} from 'lucide-react';
import { InteresadoService } from '../services/interesado.service';

export const AdminStaffPlatforms = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterState, setFilterState] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [expandedTextId, setExpandedTextId] = useState(null);
  const [showHelp, setShowHelp] = useState(false);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const data = await InteresadoService.getInteresados();
      setLeads(data.results || []);
    } catch (error) {
      console.error("Error cargando interesados:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLeads(); }, []);

  const handleMarcarAtendido = async (id) => {
    try {
      await InteresadoService.marcarAtendido(id);
      setLeads(leads.map(l => l.id === id ? { ...l, atendido: true, fecha_atencion: new Date().toISOString() } : l));
    } catch (error) {
      alert("Error al actualizar el registro.");
    }
  };

  const getLeadStatus = (lead) => {
    if (lead.atendido) return { color: 'bg-[#608045]', badge: 'bg-[#608045]/10 text-[#608045]', label: 'Atendido', icon: <CheckCircle size={14}/> };
    const dias = Math.floor((new Date() - new Date(lead.fecha_registro)) / (1000 * 60 * 60 * 24));
    if (dias > 2) return { color: 'bg-[#CA6C4E]', badge: 'bg-[#CA6C4E]/10 text-[#CA6C4E]', label: 'Urgente', icon: <AlertTriangle size={14} className="animate-pulse"/> };
    return { color: 'bg-[#EAA638]', badge: 'bg-[#EAA638]/10 text-[#EAA638]', label: 'Pendiente', icon: <Clock size={14}/> };
  };

  const groupLeadsByDate = (leadsToGroup) => {
    const groups = {};
    leadsToGroup.forEach(lead => {
      const date = new Date(lead.fecha_registro).toLocaleDateString('es-EC', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
      });
      if (!groups[date]) groups[date] = [];
      groups[date].push(lead);
    });
    return groups;
  };

  const filteredLeads = leads.filter(lead => {
    const status = getLeadStatus(lead);
    const leadDate = new Date(lead.fecha_registro).toISOString().split('T')[0];
    const matchesFilter = filterState === 'todos' || status.label.toLowerCase() === filterState;
    const matchesSearch = lead.nombre_completo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.curso_titulo?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStartDate = !startDate || leadDate >= startDate;
    const matchesEndDate = !endDate || leadDate <= endDate;

    return matchesFilter && matchesSearch && matchesStartDate && matchesEndDate;
  });

  const groupedLeads = groupLeadsByDate(filteredLeads);

  return (
    <div className="space-y-8 pb-20 px-4">
      {/* Cabecera Principal */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mt-4">
        <div>
          <h2 className="text-3xl font-black text-[#407978] tracking-tight uppercase font-['Lato']">Bandeja de Interesados</h2>
          <p className="text-slate-500 text-sm font-medium italic">Gestión institucional de prospectos</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowHelp(!showHelp)} className="flex items-center gap-2 bg-[#F8F5E6] px-5 py-3 rounded-2xl text-xs font-black text-[#407978] hover:bg-slate-100 transition-all border border-[#407978]/10">
            <HelpCircle size={18} className="text-[#EAA638]" /> GUÍA DE USO
          </button>
          <button onClick={fetchLeads} className="p-3 bg-[#407978] text-white rounded-2xl hover:opacity-90 transition-all shadow-lg">
            <RefreshCw size={22} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {showHelp && (
        <div className="bg-[#407978] text-white p-6 rounded-3xl shadow-xl animate-fade-in border-l-[12px] border-[#EAA638]">
          <h4 className="font-black text-lg mb-4 flex items-center gap-2 uppercase tracking-tighter">
            <Info size={20} /> Optimización de Manejo Administrativo
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm font-['Lato']">
            <div className="bg-white/10 p-4 rounded-xl border border-white/5">
              <p className="font-bold text-[#EAA638] text-xs uppercase mb-1">🟡 Nuevos</p>
              <p className="text-[11px] opacity-80 italic">Menos de 48 horas.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/5">
              <p className="font-bold text-[#CA6C4E] text-xs uppercase mb-1">🔴 Urgentes</p>
              <p className="text-[11px] opacity-80 italic">Más de 2 días sin contactar.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/5">
              <p className="font-bold text-[#a2a46f] text-xs uppercase mb-1">🟢 Atendidos</p>
              <p className="text-[11px] opacity-80 italic">Registros gestionados.</p>
            </div>
            <div className="bg-white/20 p-4 rounded-xl border border-[#EAA638]/30">
              <p className="font-bold text-white text-xs uppercase mb-1">Filtro de Fecha y Estado</p>
              <p className="text-[11px] opacity-90 italic">Use la barra inferior para filtrar por rango de fechas o estados para un manejo más eficiente.</p>
            </div>
          </div>
        </div>
      )}

      {/* Barra de Filtros Expandida al 100% */}
      <div className="w-full flex flex-col xl:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        {/* Buscador Flexible */}
        <div className="relative flex-grow group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-all group-focus-within:text-[#407978]" size={18} />
          <input 
            type="text" placeholder="Buscar interesado..."
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border-transparent rounded-xl focus:ring-4 focus:ring-[#407978]/5 shadow-sm text-sm font-semibold transition-all font-['Lato']"
            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filtro por Fechas */}
        <div className="flex flex-col sm:flex-row gap-2 items-center flex-shrink-0">
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
            <span className="text-[9px] font-black text-[#407978] uppercase font-['Lato']">Desde:</span>
            <input 
              type="date" 
              className="bg-transparent border-none text-xs font-bold focus:ring-0 text-[#407978]"
              value={startDate} onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
            <span className="text-[9px] font-black text-[#407978] uppercase font-['Lato']">Hasta:</span>
            <input 
              type="date" 
              className="bg-transparent border-none text-xs font-bold focus:ring-0 text-[#407978]"
              value={endDate} onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          {(startDate || endDate) && (
            <button onClick={() => {setStartDate(''); setEndDate('');}} className="text-[9px] font-black text-red-500 hover:underline uppercase px-2 font-['Lato']">
              Limpiar
            </button>
          )}
        </div>

        {/* Selector de Estado */}
        <select 
          className="xl:w-64 w-full bg-[#407978] text-white border-transparent rounded-xl text-xs font-black py-3 px-6 shadow-md cursor-pointer uppercase tracking-widest font-['Lato']"
          value={filterState} onChange={(e) => setFilterState(e.target.value)}
        >
          <option value="todos">MOSTRAR TODOS</option>
          <option value="pendiente">SOLO NUEVOS</option>
          <option value="urgente">SOLO URGENTES</option>
          <option value="atendido">SOLO GESTIONADOS</option>
        </select>
      </div>

      {/* Renderizado Agrupado */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse px-2">
          {[1, 2, 3].map(i => <div key={i} className="h-80 bg-slate-200 rounded-xl"></div>)}
        </div>
      ) : Object.keys(groupedLeads).length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-slate-200 mx-2 flex flex-col items-center">
          <Users size={64} className="text-slate-200 mb-4" />
          <h3 className="text-xl font-bold text-slate-400 uppercase tracking-widest font-['Lato']">
            {filterState === 'pendiente' ? "No tienes registros nuevos por el momento, revisa los registros urgentes" : "No se encontraron resultados"}
          </h3>
        </div>
      ) : (
        <div className="space-y-12">
          {Object.entries(groupedLeads).map(([date, items]) => (
            <div key={date} className="space-y-6">
              <div className="flex items-center gap-4 px-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#407978] bg-white border border-slate-200 px-6 py-2 rounded-full shadow-sm font-['Lato']">
                  {date}
                </span>
                <div className="h-px flex-1 bg-slate-200"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-2">
                {items.map((lead) => {
                  const status = getLeadStatus(lead);
                  const isLong = lead.mensaje?.length > 80;
                  const isExpanded = expandedTextId === lead.id;

                  return (
                    <div key={lead.id} className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-[#407978]/20 transition-all flex flex-col shadow-sm">
                      <div className={`h-2.5 w-full ${status.color}`}></div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-start justify-between mb-4">
                          <div className="size-10 rounded-lg bg-[#F8F5E6] flex items-center justify-center text-[#407978] border border-slate-100">
                            <Users size={20} strokeWidth={2.5}/>
                          </div>
                          <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase border flex items-center gap-1.5 ${status.badge} font-['Lato']`}>
                            {status.icon} {status.label}
                          </span>
                        </div>

                        <h3 className="font-bold text-lg text-[#407978] leading-tight mb-2 group-hover:text-black transition-colors font-['Lato']">
                          {lead.nombre_completo}
                        </h3>
                        
                        {/* Carrera Resaltada en Azul Institucional sutil siguiendo el manual */}
                        <div className="bg-[#407978]/5 text-[#407978] px-3 py-2 rounded-lg mb-4 border border-[#407978]/10">
                          <p className="text-[10px] font-black uppercase leading-tight font-['Lato']">
                            {lead.curso_titulo}
                          </p>
                        </div>
                        
                        <div className="bg-[#F8F5E6]/50 rounded-lg p-4 mb-4 border border-slate-100 flex-1">
                          <p className="text-[#407978]/50 text-[9px] font-black uppercase mb-2 tracking-widest font-['Lato']">Mensaje:</p>
                          <p className={`text-slate-600 text-[11px] leading-relaxed italic font-['Lato'] ${!isExpanded && isLong ? 'line-clamp-3' : ''}`}>
                            "{lead.mensaje || "Sin comentarios adicionales."}"
                          </p>
                          {isLong && (
                            <button 
                              onClick={() => setExpandedTextId(isExpanded ? null : lead.id)}
                              className="text-[#608045] text-[9px] font-black mt-2 hover:underline flex items-center gap-1 uppercase font-['Lato']"
                            >
                              {isExpanded ? <>Colapsar <ChevronUp size={10}/></> : <>Ver completo <ChevronDown size={10}/></>}
                            </button>
                          )}
                        </div>

                        <div className="flex gap-2 mb-4">
                          <a href={`mailto:${lead.email}`} className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-[#407978] hover:text-white text-[#407978] py-3 rounded-xl text-[10px] font-black transition-all border border-slate-200 uppercase font-['Lato']">
                            <Mail size={14} /> Email
                          </a>
                          <a href={`https://wa.me/${lead.telefono}`} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-green-600 hover:text-white text-green-600 py-3 rounded-xl text-[10px] font-black transition-all border border-green-600/20 uppercase font-['Lato']">
                            <Phone size={14} /> WhatsApp
                          </a>
                        </div>

                        {!lead.atendido ? (
                          <button 
                            onClick={() => handleMarcarAtendido(lead.id)}
                            className="w-full bg-[#EAA638] hover:bg-[#407978] text-white py-4 rounded-xl text-[10px] font-black transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 uppercase tracking-widest font-['Lato']"
                          >
                            <CheckCircle size={16} strokeWidth={2.5}/> Finalizar Atención
                          </button>
                        ) : (
                          <div className="w-full bg-slate-50 text-slate-400 py-4 rounded-lg text-[10px] font-black flex items-center justify-center gap-2 uppercase border border-dashed border-slate-200 font-['Lato']">
                            <CheckCircle size={16} /> Registro Gestionado
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};