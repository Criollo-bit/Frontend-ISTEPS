import React, { useState, useEffect } from 'react';
import { GraduationCap, Users, BookOpen, CheckCircle } from 'lucide-react';

// ✅ SERVICIO DE ANALÍTICA CONECTADO A RAILWAY
import { AnalyticsService } from "./services/analytics.service";
// ✅ IMPORTACIÓN DEL SERVICE PARA REGISTRO DE INTERESADOS
import { OfertaService } from './services/oferta.service'; 
// ✅ IMPORTACIÓN DE UTILIDADES DE TEMA
import { applyTheme, defaultTheme as themeFallback } from './utils/theme';

// Componentes Globales
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LeadFormModal } from './components/LeadFormModal';
import { EmergencyModal } from './components/EmergencyModal';
import { AdminLayout } from './components/AdministrativoLayout'; 

// Vistas
import { LoginScreen } from './views/LoginScreen';
import { AcademicOffer } from './views/AcademicOffer';
import { StudentPlatforms } from './views/StudentPlatforms';
import { AdminStaffPlatforms } from './views/AdministrativoStaffPlatforms'; 
import { SomosISTEPS } from './views/SomosISTEPS';
import { Publicaciones } from './views/Publicaciones';
import { Blogs } from './views/Blogs';
import { Noticias } from './views/Noticias';
import { Contacto } from './views/Contacto';
import { Autoridades } from './views/Autoridades';
import { MesaTecnica } from './views/MesaTecnica';
import { Transparencia } from './views/Transparencia';
import { CareerDetail } from './views/CareerDetail';
import { AdminPanel } from './views/AdminPanel';
import { UserProfile } from './views/UserProfile'; 

// Configuración por defecto (Claro - Fallback local)
const localDefaultTheme = {
  primary: '#407978',
  secondary: '#608045',
  background: '#F8F5E6',
  accent: '#CA6C4E',
  yellow: '#EAA638'
};

// Configuración Oscura
const darkTheme = {
  primary: '#4fd1c5',
  secondary: '#9ae6b4',
  background: '#1a202c',
  accent: '#fbd38d',
  yellow: '#f6e05e'
};

export default function App() {
  const [view, setView] = useState('home'); 
  const [userType, setUserType] = useState(null); 
  
  // Auth State
  const [userRole, setUserRole] = useState(localStorage.getItem('user_role') || null);
  const [userEmail, setUserEmail] = useState(localStorage.getItem('user_email') || null); 

  const [isModalOpen, setIsModalOpen] = useState(true);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [viewCounts, setViewCounts] = useState({});

  // Tema y Modal Emergencia
  const [customTheme, setCustomTheme] = useState(localDefaultTheme);
  const [emergencyModal, setEmergencyModal] = useState({ isActive: false, title: "", message: "" });

  // ✅ CAPTURA DE VISITA INICIAL (PAGEVIEW)
  useEffect(() => {
    const registrarCargaPagina = async () => {
      try {
        await AnalyticsService.trackEvent(
          'pageview', 
          window.location.href, 
          'Ingreso inicial a la plataforma'
        );
      } catch (err) {
        console.warn("Analytics: Error al registrar pageview inicial");
      }
    };
    registrarCargaPagina();
  }, []);

  // Init: Cargar contadores de visualización locales
  useEffect(() => {
    const savedString = localStorage.getItem('isteps_career_views');
    const savedCounts = savedString ? JSON.parse(savedString) : {};
    setViewCounts(savedCounts);
  }, []);

  // ✅ NUEVO: Cargar Tema Dinámico desde la API
  useEffect(() => {
    const loadDynamicTheme = async () => {
      let baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
      if (!baseUrl.endsWith('/api')) baseUrl = `${baseUrl}/api`;

      try {
        const response = await fetch(`${baseUrl}/config/tema/activo/`);
        if (response.ok) {
          const themeData = await response.json();
          // Aplicamos al DOM
          applyTheme(themeData);
          // Sincronizamos estado local para componentes que lo usen
          setCustomTheme({
            primary: themeData.color_primario,
            secondary: themeData.color_secundario,
            background: themeData.color_fondo,
            accent: themeData.color_texto_titulos,
            yellow: themeData.color_texto_tituloalternativo
          });
        } else {
          // Si falla la API, aplicamos el fallback de theme.js
          applyTheme(themeFallback);
        }
      } catch (err) {
        console.error("Error cargando tema dinámico:", err);
        applyTheme(themeFallback);
      }
    };
    loadDynamicTheme();
  }, []);

  // Init: Configuración de Emergencia y Redirección Microsoft
  useEffect(() => {
    let baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
    if (!baseUrl.endsWith('/api')) baseUrl = `${baseUrl}/api`;
    
    const emergencyUrl = `${baseUrl}/config/emergencia/`;
    fetch(emergencyUrl)
      .then(res => res.json())
      .then(data => setEmergencyModal(data))
      .catch(err => console.error(err));

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('login') === 'success') {
      window.history.replaceState({}, document.title, window.location.pathname);
      setIsModalOpen(false);
      setView('login');
    }
  }, [userEmail]);

  // --- HANDLERS TEMA ---
  const handleSaveTheme = (newTheme) => {
    setCustomTheme(newTheme);
    localStorage.setItem('isteps_theme', JSON.stringify(newTheme));
    alert("¡Diseño actualizado!");
    setView('home'); 
  };

  const handleResetTheme = () => {
    setCustomTheme(localDefaultTheme);
    localStorage.removeItem('isteps_theme');
    applyTheme(themeFallback);
    return localDefaultTheme;
  };

  const toggleDarkMode = (isDark) => {
      setCustomTheme(isDark ? darkTheme : localDefaultTheme);
      // Aquí podrías llamar a applyTheme con valores fijos de darkTheme si fuera necesario
  };

  // --- AUTH HANDLERS ---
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
        body: JSON.stringify({ refresh: refreshToken }),
      });
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    } finally {
      localStorage.removeItem('user_role');
      localStorage.removeItem('user_email');
      localStorage.removeItem('token'); 
      localStorage.removeItem('refresh_token'); 
      setUserRole(null);
      setUserEmail(null);
      setCustomTheme(localDefaultTheme); 
      setView('home');
      setIsModalOpen(true); 
    }
  };

  const handleUserTypeSelect = (type) => {
    if (type === 'student') {
      setIsModalOpen(false);
      // 👇 CAMBIO PARA LA DEMO: Si es admin, lo manda a admin_staff en vez de secret_admin_panel
      if (userRole === 'admin') setView('admin_staff');
      else if (userRole === 'administrativo') setView('admin_staff');
      else if (userRole === 'student') setView('platforms');
      else setView('login');
    } else {
      setUserType('new');
      setIsModalOpen(false);
      setView('oferta'); 
    }
  };

  const handleLoginSuccess = (userData) => {
    const role = userData.role || 
                 (userData.is_superuser ? 'admin' : null) || 
                 (userData.grupos?.includes('Administrativo') ? 'administrativo' : 'student');
    
    const email = userData.email;
    setUserRole(role);
    setUserEmail(email);
    localStorage.setItem('user_role', role);
    localStorage.setItem('user_email', email);
    setIsModalOpen(false);
    
    // 👇 CAMBIO PARA LA DEMO: Si es admin, lo manda a admin_staff en vez de secret_admin_panel
    if (role === 'admin') {
      setView('admin_staff');
    } else if (role === 'administrativo') {
      setView('admin_staff'); 
    } else {
      setView('platforms');
    }
  };

  // --- CAREER HANDLERS ---
  const handleCareerClick = (career) => {
    setSelectedCareer(career); 
    AnalyticsService.trackEvent('click', window.location.href, `Career Selection: ${career.title}`);
    
    if (userRole === 'admin' || userRole === 'administrativo') {
      setView('career_detail');
    } else {
      setShowLeadForm(true); 
    }
  };

  const handleLeadSubmit = async (data) => {
    try {
      const payload = { ...data, curso_interes: selectedCareer.id };
      await OfertaService.registrarInteresado(payload); 

      const currentLeads = JSON.parse(localStorage.getItem('isteps_leads') || '[]');
      localStorage.setItem('isteps_leads', JSON.stringify([...currentLeads, { ...payload, date: new Date().toISOString() }]));

      const currentCounts = JSON.parse(localStorage.getItem('isteps_career_views') || '{}');
      const newCount = (currentCounts[selectedCareer.id] || 0) + 1;
      const updatedCounts = { ...currentCounts, [selectedCareer.id]: newCount };
      localStorage.setItem('isteps_career_views', JSON.stringify(updatedCounts));
      setViewCounts(updatedCounts);

      AnalyticsService.trackEvent('submit', window.location.href, `Lead Form Success: ${selectedCareer.title}`);
      setShowLeadForm(false);
      setView('career_detail'); 
    } catch (error) {
      console.error("Error al registrar interesado");
      setShowLeadForm(false);
      setView('career_detail');
    }
  };

  const appStyles = {
    '--color-primary': customTheme.primary,
    '--color-secondary': customTheme.secondary,
    '--color-bg': customTheme.background,
    '--color-accent': customTheme.accent,
    '--color-yellow': customTheme.yellow || '#EAA638',
  };

  const renderCurrentView = () => {
    switch(view) {
      case 'secret_admin_panel': 
        return (
          <AdminPanel 
            currentTheme={customTheme} 
            onSave={handleSaveTheme} 
            onClose={() => setView('home')}
            onReset={handleResetTheme}
            onLogout={handleLogout}
            onModalUpdate={(newConfig) => setEmergencyModal(newConfig)}
            emergencyModal={emergencyModal}
          />
        );
      case 'home': case 'somos': return <SomosISTEPS userRole={userRole} />;
      case 'autoridades': return <Autoridades userRole={userRole} />;
      case 'mesa_tecnica': return <MesaTecnica userRole={userRole} />;
      case 'transparencia': return <Transparencia userRole={userRole} />;
      case 'oferta': return <AcademicOffer onSelectCareer={handleCareerClick} viewCounts={viewCounts} userRole={userRole} />;
      case 'career_detail': 
        return (
          <CareerDetail 
            career={selectedCareer} 
            viewCounts={viewCounts} 
            onBack={() => setView('oferta')}
            onRegister={() => alert("Redirigiendo...")}
          />
        );
      case 'publicaciones': return <Publicaciones userRole={userRole} />;
      case 'blogs': return <Blogs userRole={userRole} />;
      case 'noticias': return <Noticias userRole={userRole} />;
      case 'contacto': return <Contacto />;
      case 'platforms': return <StudentPlatforms userRole={userRole} />;
      case 'admin_staff': return <AdminStaffPlatforms userRole={userRole} />;
      case 'perfil': return <UserProfile userEmail={userEmail} onThemeChange={toggleDarkMode} />;
      default: return <SomosISTEPS userRole={userRole} />;
    }
  };

  return (
    <div style={appStyles} className="font-sans text-[#2C3E50] bg-[var(--color-bg)] min-h-screen flex flex-col transition-colors duration-500">
      
      {!isModalOpen && (userRole === 'administrativo' || (userRole === 'admin' && view === 'admin_staff')) ? (
        <AdminLayout 
          userEmail={userEmail} 
          userRole={userRole} 
          onLogout={handleLogout} 
          setView={setView} 
          currentView={view}
        >
          {renderCurrentView()}
        </AdminLayout>
      ) : (
        <>
          {isModalOpen && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2C3E50]/95 to-[var(--color-primary)]/90"></div>
                <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" className="w-full h-full object-cover grayscale opacity-20 mix-blend-overlay" alt="Background" />
              </div>
              <div className="relative z-10 w-full max-w-5xl animate-fade-in-up">
                <div className="text-center text-white mb-12">
                  <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-2 drop-shadow-xl">ISTEPS</h1>
                  <p className="text-xl md:text-2xl font-light text-gray-300 tracking-wide">Instituto Superior Tecnológico</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-12">
                  <button onClick={() => handleUserTypeSelect('student')} className="group relative bg-white hover:bg-[#F8F5E6] p-10 rounded-3xl transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl text-left border-b-8 border-[var(--color-primary)]">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform">
                        <GraduationCap size={150} color={customTheme.primary} />
                    </div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center mb-6 text-[var(--color-primary)]"><Users size={24} /></div>
                      <h3 className="text-3xl font-black mb-3 text-gray-800 transition">Soy ISTEPS</h3>
                      <p className="text-gray-500 mb-8">Accede a tus aulas virtuales y gestión académica.</p>
                      <span className="font-bold text-[var(--color-primary)]">Ir a mi portal</span>
                    </div>
                  </button>
                  <button onClick={() => handleUserTypeSelect('new')} className="group relative bg-gradient-to-br from-[var(--color-primary)] to-[#2C3E50] p-10 rounded-3xl transition-all duration-500 transform hover:-translate-y-2 text-left border-b-8 border-[#608045]">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform"><BookOpen size={150} color="white" /></div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 text-white"><CheckCircle size={24} /></div>
                      <h3 className="text-3xl font-black mb-3 text-white">Estoy interesado</h3>
                      <p className="text-teal-100 mb-8">Conoce nuestra oferta académica.</p>
                      <span className="font-bold text-white">Ver Carreras</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {!isModalOpen && userRole !== 'admin' && emergencyModal.isActive && (
              <EmergencyModal config={emergencyModal} onClose={() => setEmergencyModal({...emergencyModal, isActive: false})} />
          )}

          {!isModalOpen && view !== 'login' && (
            <>
              <Header setView={setView} currentView={view} userRole={userRole} resetFlow={() => setIsModalOpen(true)} />
              <main className="flex-grow transition-colors duration-500">{renderCurrentView()}</main>
              {view !== 'secret_admin_panel' && <Footer onSecretTrigger={() => setView('secret_admin_panel')} />}
            </>
          )}

          {!isModalOpen && view === 'login' && (
            <main className="flex-grow">
                <LoginScreen onLoginSuccess={handleLoginSuccess} onBack={() => setIsModalOpen(true)} />
            </main>
          )}
        </>
      )}
      <LeadFormModal isOpen={showLeadForm} onClose={() => setShowLeadForm(false)} onSubmit={handleLeadSubmit} careerTitle={selectedCareer?.title} />
    </div>
  );
}