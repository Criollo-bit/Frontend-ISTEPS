import React from 'react';
import { 
  Users, 
  Settings, 
  LogOut, 
  Bell, 
  User,
  Laptop,
  Landmark,
  School,
  Headset,
  ChevronDown,
  Shield,
  GraduationCap,
  Home
} from 'lucide-react';

export const AdminLayout = ({ children, userEmail, userRole, onLogout, setView, currentView }) => {
  const userName = userEmail ? userEmail.split('@')[0] : 'Administrativo';

  const sidebarLinks = [
    { id: 'admin_staff', label: 'Interesados', icon: <Users size={20} /> },
    { id: 'eva_link', label: 'EVA', icon: <Laptop size={20} /> },
    { id: 'sga_link', label: 'SGA', icon: <Landmark size={20} /> },
    { id: 'config_admin', label: 'Configuración', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8F5E6] font-['Lato']">
      {/* SIDEBAR IZQUIERDO (CONSERVADO) */}
      <aside className="w-64 flex-shrink-0 bg-[#407978] flex flex-col shadow-2xl z-20">
        <div className="p-6 flex flex-col items-center gap-2 border-b border-white/10 bg-black/10">
          <div className="size-16 rounded-full bg-white p-1 shadow-inner flex items-center justify-center">
            <div className="size-full rounded-full bg-[#EAA638] flex items-center justify-center text-white">
              <School size={32} strokeWidth={2.5} />
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-white text-xl font-black leading-none tracking-tight">ISTEPS</h1>
            <p className="text-[#EAA638] text-[10px] font-bold uppercase tracking-widest mt-1">Panel Administrativo</p>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-6">
          {sidebarLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setView(link.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                currentView === link.id 
                ? 'bg-[#EAA638] text-white font-bold shadow-md' 
                : 'text-white/80 hover:text-white hover:bg-[#608045]/50'
              }`}
            >
              {link.icon}
              <span className="text-sm font-semibold">{link.label}</span>
            </button>
          ))}
          <a href="https://wa.me/593985727047" target="_blank" rel="noreferrer" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/80 hover:text-white hover:bg-blue-600/30 transition-all border-t border-white/5 mt-4">
            <Headset size={20} />
            <span className="text-sm font-semibold">Soporte Técnico</span>
          </a>
        </nav>

        <div className="p-4 mt-auto border-t border-white/10 bg-black/5">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 mb-3">
            <div className="size-9 rounded-full bg-[#608045] flex items-center justify-center text-white ring-2 ring-[#EAA638]/30">
              <User size={18} />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-xs font-bold text-white truncate capitalize">{userName}</p>
              <p className="text-[9px] text-white/50 truncate uppercase tracking-tighter">Secretaría / Admisiones</p>
            </div>
          </div>
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2 text-white bg-red-500 hover:bg-red-600 rounded-lg transition-all text-xs font-bold shadow-sm">
            <LogOut size={16} /> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* HEADER SUPERIOR CORREGIDO */}
        <header className="h-20 flex items-center justify-between px-8 bg-white border-b border-slate-200 shadow-sm z-30">
          <div className="flex items-center flex-1">
             <div className="text-[#407978] font-black text-sm hidden lg:block border-l-4 border-[#608045] pl-3 uppercase tracking-tighter max-w-md">
               Instituto Superior Tecnológico de la Economía Social, Popular y Solidaria
             </div>
          </div>

          {/* ESTA ES LA ZONA QUE DEBES REVISAR - ALINEACIÓN DERECHA */}
          <div className="flex items-center gap-4">
            
            {/* BOTÓN DE VISTA: IDÉNTICO AL QUE YA TIENES FUNCIONANDO EN EL OTRO NAVBAR */}
            {userRole === 'admin' && (
              <div className="relative group/role">
                <button className="flex items-center gap-2 bg-[#407978] text-white px-4 py-2 rounded-full font-bold text-[11px] shadow-md hover:bg-[#2d5655] transition-all uppercase whitespace-nowrap">
                  <Shield size={14} /> 
                  VISTA: SECRETARÍA
                  <ChevronDown size={14} />
                </button>

                {/* MENÚ DESPLEGABLE CON Z-INDEX ALTO PARA QUE NO QUEDE ATRÁS DE LA BANDEJA */}
                <div className="absolute top-full right-0 mt-2 w-52 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 opacity-0 invisible group-hover/role:opacity-100 group-hover/role:visible transition-all z-[120] ring-1 ring-black/5">
                  <div className="px-4 py-2 mb-1 border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Cambiar Entorno</div>
                  
                  <button onClick={() => setView('secret_admin_panel')} className="w-full flex items-center gap-3 px-4 py-3 text-[11px] font-bold text-[#407978] hover:bg-slate-50 transition-colors uppercase text-left">
                    <Shield size={16} /> Panel Maestro
                  </button>
                  
                  <button onClick={() => setView('admin_staff')} className="w-full flex items-center gap-3 px-4 py-3 text-[11px] font-bold text-[#EAA638] bg-slate-50 transition-colors uppercase text-left border-l-4 border-[#EAA638]">
                    <Users size={16} /> Vista Secretaría
                  </button>
                  
                  <button onClick={() => setView('platforms')} className="w-full flex items-center gap-3 px-4 py-3 text-[11px] font-bold text-[#CA6C4E] hover:bg-slate-50 transition-colors uppercase text-left">
                    <GraduationCap size={16} /> Vista Estudiante
                  </button>
                </div>
              </div>
            )}

            {/* CAMPANA DE NOTIFICACIONES */}
            <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 size-2.5 bg-[#CA6C4E] rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-[#F8F5E6] p-8 relative">
          <div className="max-w-7xl mx-auto animate-fade-in">{children}</div>
        </div>
      </main>
    </div>
  );
};