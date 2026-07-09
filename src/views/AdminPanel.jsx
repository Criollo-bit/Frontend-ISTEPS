import React, { useState, useEffect } from 'react';
import { X, Save, RotateCcw, LogOut, Layout, AlertTriangle, MessageSquare, Upload, BarChart2, TrendingUp, Users, Eye, PieChart as PieChartIcon, Activity, Calendar, FileText, Download, CheckCircle, Clock, Shield, Lock, PaintBucket, Check } from 'lucide-react';

// ✅ IMPORTACIÓN DEL SERVICE
import { AnalyticsService } from '../services/analytics.service';
import axios from 'axios';

export const AdminPanel = ({ currentTheme, onSave, onClose, onReset, onLogout, onModalUpdate, emergencyModal }) => {
  // --- ESTADO NAVEGACIÓN ---
  const [activeTab, setActiveTab] = useState('dashboard');

  // --- ESTADOS GENERALES ---
  const [theme, setTheme] = useState(currentTheme);
  const [modalConfig, setModalConfig] = useState(emergencyModal);
  const [studentMsg, setStudentMsg] = useState({ isActive: false, title: '', message: '', image: null });

  // --- ESTADOS TEMAS DINÁMICOS ---
  const [availableThemes, setAvailableThemes] = useState([]);
  const [selectedThemeId, setSelectedThemeId] = useState('');

  // --- ESTADOS DASHBOARD ---
  const [stats, setStats] = useState({ 
    total_pageviews: 0,
    pageviews_hoy: 0, // ✅ Vinculado a la nueva métrica de EventoNavegacion
    total_interesados: 0,
    interesados_por_carrera: [], 
    total_visitas_hoy: 0, 
    total_visitas_semana: 0, 
    paginas_top: [], 
    eventos_por_tipo: [], 
    total_visitas_mes: 0 
  });
  const [chartType, setChartType] = useState('barras'); 
  const [filter, setFilter] = useState('7d'); 

  // --- ESTADOS REPORTES ---
  const [reports, setReports] = useState([]);
  const [newReport, setNewReport] = useState({ nombre: '', tipo_reporte: 'general', formato_salida: 'pdf', periodo_inicio: '', periodo_fin: '' });
  const [generating, setGenerating] = useState(false);

  // --- ESTADOS AUDITORÍA ---
  const [auditLogs, setAuditLogs] = useState([]);

  // --- CARGA DE DATOS INICIAL ---
  useEffect(() => {
    loadDashboardData();
    loadReports();
    loadAuditLogs();
    loadThemesFromDB(); 
  }, []);

  useEffect(() => {
    if (activeTab === 'dashboard') loadDashboardData();
    if (activeTab === 'security') loadAuditLogs();
  }, [filter, activeTab]);

  // --- FUNCIONES DE CARGA ---
  const loadThemesFromDB = async () => {
    try {
      let baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
      if (!baseUrl.endsWith('/api')) baseUrl = `${baseUrl}/api`;
      
      const response = await axios.get(`${baseUrl}/config/tema/`);
      const temasData = response.data.results || response.data; 
      setAvailableThemes(temasData);
      
      const active = temasData.find(t => t.esta_activo);
      if (active) {
        setSelectedThemeId(active.id);
        setTheme(active);
      }
    } catch (err) { 
      console.error("Error cargando temas de DB:", err);
    }
  };

  const loadDashboardData = async () => {
    try {
      const data = await AnalyticsService.getDashboardData({ period: filter });
      if(data) setStats(data);
    } catch (err) { 
      console.error("Error Dashboard:", err); 
    }
  };

  const loadReports = async () => {
    try {
      const data = await AnalyticsService.getReportsHistory();
      setReports(data.results || []);
    } catch (err) { console.error("Error Reportes:", err); }
  };

  const loadAuditLogs = async () => {
    try {
      const data = await AnalyticsService.getAuditLogs(1); 
      setAuditLogs(data.results || []);
    } catch (err) { console.error("Error Logs:", err); }
  };

  // --- HANDLERS ---
  const handleColorChange = (e) => {
    const { name, value } = e.target;
    setTheme(prev => ({ ...prev, [name]: value }));
  };
  
  const handleThemeSelection = async (e) => {
    const themeId = e.target.value;
    if (!themeId) return;

    setSelectedThemeId(themeId);
    const selected = availableThemes.find(t => t.id === themeId);
    
    if (selected) {
      setTheme(selected); 
      
      try {
        let baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
        if (!baseUrl.endsWith('/api')) baseUrl = `${baseUrl}/api`;
        const token = localStorage.getItem('token');

        await axios.patch(`${baseUrl}/config/tema/${themeId}/`, 
          { esta_activo: true },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        await loadThemesFromDB(); 
        onSave(selected); 
        
      } catch (err) {
        console.error("Error al activar tema:", err);
        alert("Sesión expirada o sin permisos para cambiar el tema.");
      }
    }
  };

  const handleSaveAll = async () => {
    try {
      let baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
      if (!baseUrl.endsWith('/api')) baseUrl = `${baseUrl}/api`;
      const token = localStorage.getItem('token');
      
      if (theme.id) {
        await axios.patch(`${baseUrl}/config/tema/${theme.id}/`, 
          { ...theme, esta_activo: true },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      onSave(theme); 
      onModalUpdate(modalConfig);
      alert('¡Sincronización exitosa!');
      loadThemesFromDB(); 
    } catch (error) { 
      alert('Error al guardar. Asegúrese de que su sesión siga activa.'); 
    }
  };

  const colorLabels = {
    color_primario: 'Primario',
    color_secundario: 'Secundario',
    color_fondo: 'Fondo General',
    color_texto_titulos: 'Títulos H1',
    color_texto_titulos2: 'Títulos H2',
    color_texto_tituloalternativo: 'Título Alt.',
    color_texto: 'Texto Cuerpo',
    color_navbar: 'Navbar',
    color_footer: 'Footer',
    color_botones: 'Botones',
    color_iconos_transparencia: 'Iconos'
  };

  const handleGenerateReport = async () => {
    setGenerating(true);
    try {
      await AnalyticsService.generateReport(newReport);
      alert("Generación de reporte solicitada");
      setTimeout(() => { loadReports(); loadAuditLogs(); }, 2000);
    } catch (err) { alert("Error al generar reporte"); }
    finally { setGenerating(false); }
  };

  // --- GRÁFICOS ---
  const maxInteresados = stats.interesados_por_carrera?.length > 0 
    ? Math.max(...stats.interesados_por_carrera.map(obj => obj.cantidad)) 
    : 1;

  const getConicGradient = () => {
    if (!stats.eventos_por_tipo?.length) return 'conic-gradient(#374151 0% 100%)';
    let gradient = 'conic-gradient('; let currentDeg = 0;
    const total = stats.eventos_por_tipo.reduce((acc, curr) => acc + curr.cantidad, 0);
    const colors = ['#14b8a6', '#f59e0b', '#3b82f6', '#ef4444']; 
    stats.eventos_por_tipo.forEach((ev, index) => {
        const deg = (ev.cantidad / (total || 1)) * 360;
        gradient += `${colors[index % colors.length]} ${currentDeg}deg ${currentDeg + deg}deg, `; currentDeg += deg;
    });
    return gradient.slice(0, -2) + ')';
  };

  return (
    <div className="fixed inset-0 z-[100] bg-gray-900 text-white overflow-y-auto animate-fade-in-up font-['Lato']">
      
      <div className="bg-gray-800 p-6 shadow-xl border-b border-gray-700 sticky top-0 z-10 flex justify-between items-center">
        <div className="flex items-center gap-8">
           <div>
             <h2 className="text-2xl font-black text-white flex items-center gap-2"><Layout className="text-teal-400" /> Panel de ADMIN</h2>
             <p className="text-gray-400 text-sm font-bold uppercase tracking-widest opacity-70">Superusuario</p>
           </div>
           
           <div className="hidden md:flex bg-gray-900 rounded-lg p-1 gap-1">
              <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2 rounded-md text-sm font-bold flex items-center gap-2 transition ${activeTab === 'dashboard' ? 'bg-teal-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>
                 <BarChart2 size={16}/> Dashboard
              </button>
              <button onClick={() => setActiveTab('reports')} className={`px-4 py-2 rounded-md text-sm font-bold flex items-center gap-2 transition ${activeTab === 'reports' ? 'bg-teal-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>
                 <FileText size={16}/> Reportes
              </button>
              <button onClick={() => setActiveTab('security')} className={`px-4 py-2 rounded-md text-sm font-bold flex items-center gap-2 transition ${activeTab === 'security' ? 'bg-teal-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>
                 <Shield size={16}/> Seguridad
              </button>
           </div>
        </div>

        <div className="flex gap-4">
            <button onClick={onLogout} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-bold transition text-sm shadow-xl"><LogOut size={18} /> Salir</button>
            <button onClick={onClose} className="bg-gray-700 hover:bg-gray-600 p-2 rounded-full transition"><X size={24} /></button>
        </div>
      </div>

      <div className="container mx-auto p-8 max-w-6xl space-y-8">
        {activeTab === 'dashboard' && (
            <>
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Tarjeta 1: Visitas Hoy (Cambiado de orden y métrica) */}
                    <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 relative overflow-hidden">
                        <div className="absolute right-0 top-0 p-4 opacity-10"><BarChart2 size={100} /></div>
                        <h3 className="text-gray-400 text-xs font-black uppercase mb-2">Visitas Hoy</h3>
                        <p className="text-4xl font-black text-white animate-fade-in-up">{stats.pageviews_hoy || 0}</p>
                        <div className="text-yellow-500 text-[10px] font-bold mt-2 flex items-center gap-1 uppercase tracking-widest">Actividad Diaria</div>
                    </div>

                    {/* Tarjeta 2: Visitas Totales */}
                    <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 relative overflow-hidden">
                        <div className="absolute right-0 top-0 p-4 opacity-10"><Eye size={100} /></div>
                        <h3 className="text-gray-400 text-xs font-black uppercase mb-2">Visitas Totales</h3>
                        <p className="text-4xl font-black text-white">{stats.total_pageviews || 0}</p>
                        <div className="text-teal-400 text-[10px] font-bold mt-2 flex items-center gap-1 uppercase tracking-widest"><TrendingUp size={10}/> Navegación Histórica</div>
                    </div>

                    {/* Tarjeta 3: Interesados (Registros reales) */}
                    <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 relative overflow-hidden">
                        <div className="absolute right-0 top-0 p-4 opacity-10"><Users size={100} /></div>
                        <h3 className="text-gray-400 text-xs font-black uppercase mb-2">Interesados</h3>
                        <p className="text-4xl font-black text-white">{stats.total_interesados || 0}</p>
                        <p className="text-teal-400 text-[10px] mt-1 uppercase font-bold tracking-tighter">Registros en Formulario</p>
                    </div>
                </section>

                <section className="bg-gray-800 rounded-3xl border border-gray-700 overflow-hidden shadow-2xl">
                    <div className="bg-gray-700/30 p-5 border-b border-gray-700 flex flex-col xl:flex-row justify-between items-center gap-4">
                        <h4 className="font-black text-gray-300 flex items-center gap-2 text-lg uppercase tracking-tighter"><Activity size={20} className="text-teal-400"/> Analítica de Comportamiento</h4>
                        <div className="flex flex-col md:flex-row gap-4 items-center">
                            <div className="flex bg-gray-900 rounded-lg p-1 gap-1">
                                {['24h', '7d', '30d'].map((f) => (
                                    <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded text-xs font-black transition-all uppercase ${filter === f ? 'bg-gray-700 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>{f}</button>
                                ))}
                            </div>
                            <div className="flex bg-gray-900 rounded-lg p-1 gap-1">
                                <button onClick={() => setChartType('barras')} className={`px-4 py-1.5 rounded-md text-xs font-black transition-all flex items-center gap-2 ${chartType === 'barras' ? 'bg-teal-600 text-white' : 'text-gray-400'}`}><BarChart2 size={14} /> Interés</button>
                                <button onClick={() => setChartType('dona')} className={`px-4 py-1.5 rounded-md text-xs font-black transition-all flex items-center gap-2 ${chartType === 'dona' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}><PieChartIcon size={14} /> Eventos</button>
                            </div>
                        </div>
                    </div>

                    <div className="p-10 min-h-[400px] flex items-center justify-center bg-gray-800/50">
                        {chartType === 'barras' && (
                            <div className="w-full space-y-6 animate-fade-in-up">
                                <h5 className="text-[10px] text-gray-500 font-black mb-4 uppercase tracking-[0.3em] text-center italic">Interesados por Carrera ({filter})</h5>
                                {stats.interesados_por_carrera?.length > 0 ? stats.interesados_por_carrera.map((c, i) => (
                                    <div key={i} className="group">
                                        <div className="flex justify-between text-xs mb-2 font-bold uppercase tracking-tight">
                                            <span className="text-gray-300 group-hover:text-teal-400 transition truncate w-2/3">{c.carrera}</span>
                                            <span className="font-mono text-teal-500">{c.cantidad} Interesados</span>
                                        </div>
                                        <div className="w-full bg-gray-900 rounded-full h-3 overflow-hidden border border-gray-700">
                                            <div 
                                                className="bg-gradient-to-r from-teal-600 to-teal-400 h-full rounded-full transition-all duration-1000 ease-out" 
                                                style={{ width: `${(c.cantidad / (maxInteresados || 1)) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                )) : <div className="text-center text-gray-500 font-bold uppercase py-20 italic">No se registran interesados en este periodo</div>}
                            </div>
                        )}
                        {chartType === 'dona' && (
                            <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full animate-fade-in-up">
                                <div className="relative w-56 h-56 rounded-full shadow-[0_0_50px_rgba(20,184,166,0.15)] transition-all duration-1000" style={{ background: getConicGradient() }}>
                                    <div className="absolute inset-0 m-auto w-36 h-36 bg-gray-800 rounded-full flex items-center justify-center border-8 border-gray-900/50">
                                        <div className="text-center"><span className="block text-3xl font-black text-white tracking-tighter">{stats.eventos_por_tipo?.reduce((acc, curr) => acc + curr.cantidad, 0) || 0}</span><span className="text-[8px] text-gray-500 uppercase font-black tracking-widest">Interacciones</span></div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 gap-3">
                                    {stats.eventos_por_tipo?.map((ev, i) => {
                                        const colors = ['bg-teal-500', 'bg-amber-500', 'bg-blue-500', 'bg-red-500'];
                                        return <div key={i} className="flex items-center gap-4 bg-gray-900/50 p-3 rounded-xl border border-gray-700/50"><div className={`w-3 h-3 rounded-full ${colors[i % colors.length]} shadow-lg shadow-current/20`}></div><div className="flex flex-col"><span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{ev.tipo}</span><span className="text-xs font-mono text-gray-500">{ev.cantidad} registros</span></div></div>
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                <section className="bg-gray-800 rounded-3xl p-8 border border-gray-700 shadow-xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-5"><PaintBucket size={150}/></div>
                   
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                      <h3 className="text-xl font-black text-teal-400 flex items-center gap-3 uppercase tracking-tighter italic">🎨 Identidad Institucional</h3>
                      
                      <div className="w-full md:w-64">
                         <label className="block text-[10px] uppercase font-black text-gray-500 mb-2 tracking-widest">Cargar Modo / Tema</label>
                         <select 
                            value={selectedThemeId} 
                            onChange={handleThemeSelection}
                            className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white font-bold text-xs uppercase outline-none focus:border-teal-500 appearance-none cursor-pointer"
                         >
                            <option value="">-- Temas en Base de Datos --</option>
                            {availableThemes.map(t => (
                              <option key={t.id} value={t.id}>{t.clave} {t.esta_activo ? '(ACTIVO)' : ''}</option>
                            ))}
                         </select>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {Object.entries(colorLabels).map(([key, label]) => (
                        <div key={key} className="space-y-3">
                          <label className="block text-[10px] uppercase font-black text-gray-500 tracking-widest ml-1">{label}</label>
                          <div className="flex items-center gap-4 bg-gray-900 p-4 rounded-2xl border border-gray-700 hover:border-teal-500/30 transition-colors">
                            <input 
                              type="color" 
                              name={key} 
                              value={theme[key] || '#000000'} 
                              onChange={handleColorChange} 
                              className="bg-transparent border-none w-10 h-10 cursor-pointer rounded-lg" 
                            />
                            <span className="font-mono text-sm font-bold text-gray-400 uppercase tracking-widest">{theme[key] || '#000000'}</span>
                          </div>
                        </div>
                      ))}
                   </div>
                   
                   {theme.esta_activo && (
                     <div className="mt-6 flex items-center gap-2 text-teal-400 text-[10px] font-black uppercase tracking-widest">
                       <Check size={14}/> Este tema está actualmente publicado en la web.
                     </div>
                   )}
                </section>

                <section className="bg-gray-800 rounded-3xl p-8 border border-gray-700 shadow-xl border-l-[12px] border-yellow-500/50">
                    <h3 className="text-xl font-black mb-8 text-yellow-500 flex items-center gap-3 uppercase tracking-tighter italic"><AlertTriangle /> Aviso de Emergencia</h3>
                    <div className="space-y-6">
                        <div className={`flex items-center gap-4 p-5 rounded-2xl border transition-all ${modalConfig.isActive ? 'bg-yellow-500/10 border-yellow-500/50' : 'bg-gray-900 border-gray-700 opacity-40'}`}>
                            <input type="checkbox" checked={modalConfig.isActive} onChange={(e) => setModalConfig({...modalConfig, isActive: e.target.checked})} className="w-6 h-6 accent-yellow-500 cursor-pointer" id="modal-active-check" />
                            <label className="font-black uppercase text-xs cursor-pointer tracking-widest" htmlFor="modal-active-check">Activar Bloqueo Global</label>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div><label className="block text-[10px] uppercase font-black text-gray-500 mb-2 ml-1">Título</label><input type="text" value={modalConfig.title} onChange={(e) => setModalConfig({...modalConfig, title: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-white font-bold text-sm outline-none focus:border-yellow-500/50 transition-colors" /></div>
                            <div><label className="block text-[10px] uppercase font-black text-gray-500 mb-2 ml-1">Mensaje</label><textarea value={modalConfig.message} onChange={(e) => setModalConfig({...modalConfig, message: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-white font-medium text-sm outline-none focus:border-yellow-500/50 h-14 resize-none" rows={1} /></div>
                        </div>
                    </div>
                </section>

                <div className="flex justify-end gap-4 pt-8 border-t border-gray-700 pb-20">
                    <button onClick={() => { const def = onReset(); setTheme(def); }} className="flex items-center gap-2 px-6 py-3 rounded-xl font-black text-[10px] uppercase text-gray-500 hover:text-white transition tracking-widest"><RotateCcw size={16} /> Restaurar</button>
                    <button onClick={handleSaveAll} className="flex items-center gap-3 px-10 py-4 rounded-2xl font-black bg-teal-500 hover:bg-teal-400 text-gray-900 shadow-[0_10px_30px_rgba(20,184,166,0.3)] transform hover:-translate-y-1 transition text-sm uppercase tracking-tighter"><Save size={20} /> Guardar y Publicar</button>
                </div>
            </>
        )}

        {activeTab === 'reports' && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
                <div className="bg-gray-800 rounded-3xl border border-gray-700 p-8 shadow-2xl">
                    <h3 className="text-xl font-black mb-8 text-white flex items-center gap-3 uppercase tracking-tighter italic"><FileText className="text-teal-400" /> Generador de Reportes</h3>
                    <div className="space-y-6">
                        <div>
                            <label className="block text-[10px] uppercase font-black text-gray-500 mb-3 tracking-widest">Tipo</label>
                            <select className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-white outline-none focus:border-teal-500 font-bold text-xs uppercase" value={newReport.tipo_reporte} onChange={(e) => setNewReport({...newReport, tipo_reporte: e.target.value})}>
                                <option value="general">Métricas Generales</option>
                                <option value="usuarios">Actividad de Usuarios</option>
                                <option value="cursos">Interés por Carreras</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div><label className="block text-[10px] uppercase font-black text-gray-500 mb-2">Desde</label><input type="date" className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white text-xs outline-none" value={newReport.periodo_inicio} onChange={(e) => setNewReport({...newReport, periodo_inicio: e.target.value})} /></div>
                            <div><label className="block text-[10px] uppercase font-black text-gray-500 mb-2">Hasta</label><input type="date" className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white text-xs outline-none" value={newReport.periodo_fin} onChange={(e) => setNewReport({...newReport, periodo_fin: e.target.value})} /></div>
                        </div>
                        <button onClick={handleGenerateReport} disabled={generating} className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex justify-center items-center gap-3 transition shadow-xl ${generating ? 'bg-gray-700' : 'bg-teal-500 hover:bg-teal-400 text-gray-900'}`}>{generating ? <><Activity className="animate-spin"/> Procesando...</> : <><Download size={18}/> Solicitar Generación</>}</button>
                    </div>
                </div>
                <div className="bg-gray-800 rounded-3xl border border-gray-700 p-8 shadow-2xl">
                    <h3 className="text-xl font-black mb-8 text-white flex items-center gap-3 uppercase tracking-tighter italic"><Clock className="text-blue-400" /> Bóveda de Reportes</h3>
                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                        {reports.length === 0 ? <div className="text-center text-gray-500 py-20 italic font-bold uppercase tracking-widest">No hay archivos</div> : reports.map((rep) => (
                            <div key={rep.id} className="bg-gray-900/50 p-5 rounded-2xl border border-gray-700 flex justify-between items-center group hover:border-teal-500/50 transition-all">
                                <div><h4 className="font-black text-[11px] text-gray-200 uppercase tracking-tight truncate w-40">{rep.nombre}</h4><div className="flex items-center gap-3 mt-2"><span className={`text-[9px] px-3 py-1 rounded-full uppercase font-black ${rep.estado === 'completado' ? 'bg-teal-500/20 text-teal-400' : 'bg-amber-500/20 text-amber-400 animate-pulse'}`}>{rep.estado}</span><span className="text-[10px] font-mono text-gray-600">{new Date(rep.creado_en || Date.now()).toLocaleDateString()}</span></div></div>
                                {rep.estado === 'completado' && (<button onClick={() => AnalyticsService.exportToFormat(rep.id, 'pdf')} className="bg-gray-800 p-3 rounded-xl hover:bg-teal-500 hover:text-gray-900 text-teal-400 transition shadow-lg" title="Descargar PDF"><Download size={20} /></button>)}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        )}

        {activeTab === 'security' && (
            <section className="bg-gray-800 rounded-[2.5rem] border border-gray-700 overflow-hidden shadow-2xl animate-fade-in">
                <div className="p-8 border-b border-gray-700 bg-gray-800 flex justify-between items-center">
                    <h3 className="text-xl font-black text-white flex items-center gap-3 uppercase tracking-tighter italic"><Shield className="text-purple-400" /> Registro Forense de Auditoría</h3>
                    <button onClick={loadAuditLogs} className="text-[10px] font-black uppercase bg-gray-700 hover:bg-teal-600 px-5 py-2.5 rounded-full text-white transition-all shadow-lg tracking-widest flex items-center gap-2"><RotateCcw size={14}/> Sincronizar Logs</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-gray-900/80 text-gray-500 uppercase font-black text-[10px] tracking-[0.2em]">
                            <tr>
                                <th className="px-8 py-5">Timestamp</th>
                                <th className="px-8 py-5">Responsable</th>
                                <th className="px-8 py-5">Operación</th>
                                <th className="px-8 py-5">Origen IP</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700/50">
                            {auditLogs.length === 0 ? (
                                <tr><td colSpan="4" className="px-8 py-20 text-center text-gray-500 font-black uppercase tracking-[0.3em]">Sin actividad reciente</td></tr>
                            ) : (
                                auditLogs.map((log) => (
                                    <tr key={log.id} className="hover:bg-gray-700/20 transition group">
                                        <td className="px-8 py-5 whitespace-nowrap text-xs font-mono text-gray-500 group-hover:text-gray-300">{new Date(log.timestamp).toLocaleString()}</td>
                                        <td className="px-8 py-5 font-bold text-white text-xs uppercase tracking-tight">{log.usuario_username}</td>
                                        <td className="px-8 py-5">
                                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter ${
                                                log.accion.includes('LOGIN') ? 'bg-teal-500/10 text-teal-400' : 
                                                log.accion.includes('ERROR') ? 'bg-red-500/10 text-red-400' :
                                                'bg-purple-500/10 text-purple-400'
                                            }`}>
                                                {log.accion}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 font-mono text-[10px] text-gray-600 italic">{log.ip_address}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        )}
      </div>
    </div>
  );
};