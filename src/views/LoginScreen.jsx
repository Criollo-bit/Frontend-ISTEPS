import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Loader } from 'lucide-react';

// Leemos la variable de entorno de Vite. Si no está configurada, usa localhost por defecto.
// IMPORTANTE: Asegúrate de que en tu archivo .env.development tengas VITE_API_URL=http://localhost:8000
const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const LoginScreen = ({ onLoginSuccess, onBack }) => {
  const [loading, setLoading] = useState(false); // Lo cambié a false para que se vea el botón de inmediato
  const [error, setError] = useState('');

  // --- LÓGICA DE VERIFICACIÓN SILENCIOSA COMENTADA PARA LA PRESENTACIÓN ---
  /*
  useEffect(() => {
    const verificarSesionSilenciosa = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/auth/social-token/`, {
          method: 'GET',
          headers: { 'Accept': 'application/json' },
          credentials: 'include', 
        });

        if (response.ok) {
          const data = await response.json();
          if (data.access) {
            localStorage.setItem('token', data.access);
            localStorage.setItem('refresh_token', data.refresh); 
            
            let userRole = 'student'; 

            if (data.user.is_superuser || data.user.is_staff) { 
              userRole = 'admin';
            } 
            else if (data.user.grupos && data.user.grupos.includes('Administrativo')) {
              userRole = 'administrativo';
            }

            onLoginSuccess({
              email: data.user.email || data.user.username,
              role: userRole,
              ...data.user
            });
          } else {
            setLoading(false);
          }
        } else {
          setLoading(false);
        }
      } catch (err) {
        console.error("Error validando sesión:", err);
        setLoading(false);
      }
    };

    verificarSesionSilenciosa();
  }, [onLoginSuccess]);
  */

  // --- LÓGICA DE LOGIN CON MICROSOFT COMENTADA ---
  /*
  const handleMicrosoftLogin = () => {
    setLoading(true);
    window.location.href = `${BACKEND_URL}/accounts/microsoft/login/`;
  };
  */

  // --- MOCK LOGIN PARA LA TESIS (MODO ADMIN) ---
  const handleDemoAdminLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulamos un retraso para que se vea la animación de carga (opcional, le da toque realista)
    setTimeout(() => {
      const fakeToken = "token-demo-tesis-12345";
      const fakeRole = "admin"; // Te dará acceso a los 3 paneles
      const fakeEmail = "steven.admin@isteps.edu.ec";

      // Guardamos en localStorage
      localStorage.setItem('token', fakeToken);
      localStorage.setItem('role', fakeRole);
      localStorage.setItem('email', fakeEmail);

      // Le pasamos los datos falsos a App.jsx tal cual los espera
      onLoginSuccess({
          email: fakeEmail,
          role: fakeRole,
          username: "Steven Admin"
      });
      setLoading(false);
    }, 800); // 800ms de retraso fingido
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gray-100 p-4" style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* Fondo con Blobs Dinámicos (Tu diseño original conservado) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full blur-3xl opacity-10" style={{ backgroundColor: 'var(--color-primary)' }}></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full blur-3xl opacity-10" style={{ backgroundColor: 'var(--color-secondary)' }}></div>
      </div>

      <div className="relative z-10 w-full max-w-xl animate-fade-in-up">
        <button 
          onClick={onBack} 
          disabled={loading}
          className={`mb-6 flex items-center transition font-bold text-base ${loading ? 'text-gray-400 cursor-not-allowed' : 'text-gray-500 hover:brightness-75'}`}
          style={{ color: loading ? '#9ca3af' : 'var(--color-primary)' }} 
        >
          <ArrowLeft size={20} className="mr-2" /> Volver al inicio
        </button>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 p-10 text-center">
          
          <div className="w-24 h-24 bg-[#f3f9fd] rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner transform -rotate-3">
             {/* Icono corporativo de Microsoft */}
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#00a4ef" className="w-12 h-12 drop-shadow-md">
               <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z"/>
             </svg>
          </div>

          <h2 className="text-3xl font-black tracking-tight text-gray-800 mb-3">Portal Institucional</h2>
          <p className="text-gray-500 text-base font-medium mb-10 leading-relaxed">
            El acceso a las plataformas del ISTEPS se realiza de forma segura mediante tu cuenta institucional Microsoft 365.
          </p>

          {error && (
              <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm font-medium">
                  {error}
              </div>
          )}

          {loading ? (
            <div className="py-6 flex flex-col items-center justify-center space-y-4">
              <Loader size={40} className="animate-spin" style={{ color: 'var(--color-primary)' }} />
              <p className="font-bold animate-pulse" style={{ color: 'var(--color-primary)' }}>Autenticando de forma segura...</p>
            </div>
          ) : (
            <button 
              onClick={handleDemoAdminLogin} // <-- AQUÍ DISPARAMOS EL MOCK
              className="w-full py-4 rounded-xl font-black text-lg text-white shadow-xl transform transition-all hover:-translate-y-1 hover:shadow-2xl active:scale-95 flex justify-center items-center bg-[#00a4ef] hover:bg-[#008bc8]"
            >
              ACCESO ADMINISTRATIVO (DEMO TESIS) <ArrowRight size={24} className="ml-2" />
            </button>
          )}
          
          <p className="mt-8 text-xs font-bold text-gray-400 uppercase tracking-widest">
            Exclusivo para estudiantes y personal ISTEPS
          </p>
        </div>
      </div>
    </div>
  );
};