import React, { useState, useEffect } from 'react';
import { Menu, ChevronDown, X, User, LogOut, Settings, LayoutDashboard, Shield, Users, GraduationCap } from 'lucide-react';
import { NotificationDropdown } from './NotificationDropdown'; 
// ✅ Enfoque Senior: Una sola fuente de alta calidad controlada por CSS
import logoColoresGrande from '../assets/LOGO-ISTEPS-colores_grande.png';

export const Header = ({ setView, currentView, userRole, resetFlow }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const token = localStorage.getItem('token');
      const refreshToken = localStorage.getItem('refresh_token'); 

      await fetch(`${BACKEND_URL}/api/auth/logout/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({
          refresh: refreshToken 
        }),
        credentials: 'include',
      });
    } catch (error) {
      console.error("Error al cerrar sesión en el servidor:", error);
    } finally {
      localStorage.removeItem('user_role');
      localStorage.removeItem('user_email');
      localStorage.removeItem('token'); 
      localStorage.removeItem('refresh_token'); 
      window.location.reload(); 
    }
  };

  const navItemClass = (viewName) => `
    group flex items-center text-[13px] font-bold uppercase tracking-wide cursor-pointer transition-colors duration-200 relative h-full flex items-center
    ${currentView === viewName || (viewName === 'publicaciones_root' && (currentView === 'publicaciones' || currentView === 'blogs')) 
      ? 'text-[var(--color-secondary)]' 
      : 'text-[var(--color-primary)] hover:opacity-80'}
  `;

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-500 ${isScrolled ? 'bg-[var(--color-bg)] shadow-md py-2' : 'bg-[var(--color-bg)] py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center relative">
        
        {/* ✅ LOGOTIPO - Tamaños ajustados para balance visual perfecto */}
        <div className="flex items-center cursor-pointer group" onClick={resetFlow}>
          <img 
            src={logoColoresGrande} 
            alt="ISTEPS Logo" 
            className={`transition-all duration-500 object-contain ${isScrolled ? 'h-12' : 'h-20'}`}
          />
        </div>

        {/* MENÚ DE ESCRITORIO */}
        <nav className="hidden xl:flex items-center space-x-8 h-full">
          <button onClick={() => setView('home')} className={navItemClass('home')}>Inicio</button>
          
          <div className="relative group h-full flex items-center">
            <button className={navItemClass('somos')}>
              Somos ISTEPS <ChevronDown size={14} className="ml-1 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 mt-0 w-56 bg-[var(--color-bg)] shadow-xl rounded-b-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 border-t-4 border-[var(--color-primary)] z-50 ring-1 ring-black/5">
              <button onClick={() => setView('autoridades')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-primary)] hover:text-white text-xs font-bold text-gray-500 border-b border-gray-100/10 uppercase transition-colors">Autoridades</button>
              <button onClick={() => setView('mesa_tecnica')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-primary)] hover:text-white text-xs font-bold text-gray-500 border-b border-gray-100/10 uppercase transition-colors">Mesa Técnica</button>
              <button onClick={() => setView('transparencia')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-primary)] hover:text-white text-xs font-bold text-gray-500 uppercase transition-colors">Transparencia</button>
            </div>
          </div>

          <div className="relative group h-full flex items-center">
            <button onClick={() => setView('oferta')} className={navItemClass('oferta')}>
              Oferta Académica <ChevronDown size={14} className="ml-1 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 mt-0 w-64 bg-[var(--color-bg)] shadow-xl rounded-b-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 border-t-4 border-[var(--color-accent)] z-50 ring-1 ring-black/5">
              <button onClick={() => setView('oferta')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-accent)] hover:text-white text-xs font-bold text-gray-500 transition-colors uppercase">TECNOLÓGIAS SUPERIORES</button>
              <button onClick={() => setView('oferta')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-accent)] hover:text-white text-xs font-bold text-gray-500 transition-colors uppercase">EDUCACIÓN CONTINUA</button>
            </div>
          </div>

          <div className="relative group h-full flex items-center">
            <button className={navItemClass('publicaciones_root')}>
              Publicaciones <ChevronDown size={14} className="ml-1 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 mt-0 w-56 bg-[var(--color-bg)] shadow-xl rounded-b-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 border-t-4 border-[var(--color-secondary)] z-50 ring-1 ring-black/5">
              <button onClick={() => setView('publicaciones')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-secondary)] hover:text-white text-xs font-bold text-gray-500 border-b border-gray-100/10 uppercase transition-colors">Revistas / Libros</button>
              <button onClick={() => setView('blogs')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-secondary)] hover:text-white text-xs font-bold text-gray-500 uppercase transition-colors">Blogs y Artículos</button>
            </div>
          </div>
          
          <button onClick={() => setView('noticias')} className={navItemClass('noticias')}>Noticias</button>

          {/* MENU USUARIO & NOTIFICACIONES */}
          {userRole ? (
            <div className="flex items-center gap-4">
              <NotificationDropdown userEmail={localStorage.getItem('user_email')} />
              <div className="relative">
                {userRole === 'admin' ? (
                  <div className="relative group/admin">
                    <button className="flex items-center gap-2 bg-[#407978] text-white px-4 py-2 rounded-full font-bold text-[11px] shadow-md hover:shadow-lg transition-all border border-[#407978]/20">
                      <Shield size={14} /> VISTA: {currentView === 'secret_admin_panel' ? 'ADMIN' : currentView === 'admin_staff' ? 'SECRETARÍA' : 'ESTUDIANTE'}
                      <ChevronDown size={14} />
                    </button>
                    <div className="absolute top-full right-0 mt-2 w-52 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 opacity-0 invisible group-hover/admin:opacity-100 group-hover/admin:visible transition-all z-[110] ring-1 ring-black/5">
                      <div className="px-4 py-2 mb-1 border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">Cambiar de Entorno</div>
                      <button onClick={() => setView('secret_admin_panel')} className="w-full flex items-center gap-3 px-4 py-3 text-[11px] font-bold text-[#407978] hover:bg-slate-50 transition-colors uppercase">
                        <Shield size={16} /> Panel ADMIN
                      </button>
                      <button onClick={() => setView('admin_staff')} className="w-full flex items-center gap-3 px-4 py-3 text-[11px] font-bold text-[#608045] hover:bg-slate-50 transition-colors uppercase">
                        <Users size={16} /> Vista Secretaría
                      </button>
                      <button onClick={() => setView('platforms')} className="w-full flex items-center gap-3 px-4 py-3 text-[11px] font-bold text-[#CA6C4E] hover:bg-slate-50 transition-colors uppercase">
                        <GraduationCap size={16} /> Vista Estudiante
                      </button>
                      <div className="h-px bg-slate-100 my-1 mx-2"></div>
                      <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-[11px] font-bold text-red-500 hover:bg-red-50 transition-colors uppercase">
                        <LogOut size={16} /> Cerrar Sesión
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button 
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center gap-2 bg-[var(--color-bg)] px-3 py-1.5 rounded-full border border-gray-200/20 shadow-sm hover:shadow-md transition-all"
                    >
                      <div className="w-7 h-7 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center">
                        <User size={16} />
                      </div>
                      <span className="text-xs font-bold uppercase" style={{ color: 'var(--color-primary)' }}>{userRole === 'administrativo' ? 'Personal' : 'Estudiante'}</span>
                      <ChevronDown size={14} style={{ color: 'var(--color-primary)' }} />
                    </button>
                    {userMenuOpen && (
                      <div className="absolute top-full right-0 mt-2 w-48 bg-[var(--color-bg)] shadow-xl rounded-xl border border-gray-100/10 overflow-hidden z-50 animate-fade-in-up ring-1 ring-black/5">
                        <button 
                          onClick={() => { setView('perfil'); setUserMenuOpen(false); }}
                          className="w-full text-left px-4 py-3 text-sm text-gray-500 hover:bg-[var(--color-primary)] hover:text-white flex items-center gap-2 transition-colors"
                        >
                          <Settings size={16} /> Mi Perfil
                        </button>
                        <button 
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-red-500 hover:text-white flex items-center gap-2 border-t border-gray-100/10 transition-colors"
                        >
                          <LogOut size={16} /> Cerrar Sesión
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ) : (
            <button 
              onClick={() => setView('contacto')} 
              className="border-2 px-4 py-1.5 rounded transition-all font-bold uppercase text-[13px] tracking-wide"
              style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
              onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--color-primary)'; e.target.style.color = 'white'; }}
              onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--color-primary)'; }}
            >
              Contacto
            </button>
          )}
        </nav>

        {/* MENÚ MÓVIL */}
        <button className="xl:hidden text-[var(--color-primary)]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* DRAWER MÓVIL */}
      {mobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-[var(--color-bg)] shadow-2xl border-t border-gray-100/10 flex flex-col h-screen animate-fade-in-up z-40 overflow-y-auto pb-20">
          {userRole && (
             <div className="bg-[var(--color-primary)] p-6 text-white mb-2">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"><User size={20}/></div>
                   <div>
                      <p className="text-xs opacity-70 uppercase font-bold">Bienvenido</p>
                      <p className="font-bold text-lg capitalize">{userRole}</p>
                   </div>
                </div>
                {userRole === 'admin' && (
                  <div className="mt-4 space-y-2">
                    <button onClick={() => { setView('secret_admin_panel'); setMobileMenuOpen(false); }} className="w-full bg-gray-900 py-3 rounded text-[11px] font-black flex items-center justify-center gap-2 text-teal-400 border border-teal-500/30 shadow-lg uppercase tracking-widest">
                       <Shield size={16}/> Modo Maestro
                    </button>
                    <button onClick={() => { setView('admin_staff'); setMobileMenuOpen(false); }} className="w-full bg-[#EAA638] py-3 rounded text-[11px] font-black flex items-center justify-center gap-2 text-[#407978] shadow-lg uppercase tracking-widest">
                       <Users size={16}/> Modo Secretaría
                    </button>
                  </div>
                )}
                <button onClick={() => { setView('perfil'); setMobileMenuOpen(false); }} className="mt-2 w-full bg-white/10 py-2 rounded text-sm font-bold flex items-center justify-center gap-2">
                   <Settings size={16}/> Configurar Perfil
                </button>
             </div>
          )}
          <button onClick={() => { setView('home'); setMobileMenuOpen(false); }} className="px-8 py-4 text-left font-bold text-gray-500 hover:text-[var(--color-primary)] border-b border-gray-100/10">Inicio</button>
          <div className="bg-black/5 px-8 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Somos ISTEPS</div>
          <button onClick={() => { setView('autoridades'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-primary)]">Autoridades</button>
          <button onClick={() => { setView('mesa_tecnica'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-primary)]">Mesa Técnica</button>
          <button onClick={() => { setView('transparencia'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-primary)]">Transparencia</button>
          <div className="bg-black/5 px-8 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mt-2">Oferta</div>
          <button onClick={() => { setView('oferta'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-primary)]">Ver Carreras</button>
          <div className="bg-black/5 px-8 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mt-2">Publicaciones</div>
          <button onClick={() => { setView('publicaciones'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-secondary)]">Revistas</button>
          <button onClick={() => { setView('blogs'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-secondary)]">Blogs</button>
          <button onClick={() => { setView('noticias'); setMobileMenuOpen(false); }} className="px-8 py-4 text-left font-bold text-gray-500 hover:text-[var(--color-primary)] border-b border-t border-gray-100/10 mt-2">Noticias</button>
          <button onClick={() => { setView('contacto'); setMobileMenuOpen(false); }} className="px-8 py-4 text-left font-bold text-gray-500 hover:text-[var(--color-primary)] border-b border-gray-100/10">Contacto</button>
          {userRole && (
             <button onClick={handleLogout} className="px-8 py-4 text-left font-bold text-red-500 bg-red-50/10 border-t border-gray-100/10 mt-4 flex items-center gap-2">
                <LogOut size={18}/> Cerrar Sesión
             </button>
          )}
        </div>
      )}
    </header>
  );
};