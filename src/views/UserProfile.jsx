import React, { useState, useEffect } from 'react';
import { Save, User, Globe, Moon, Bell, Clock, ShieldCheck } from 'lucide-react';

export const UserProfile = ({ userEmail, onThemeChange }) => {
  const [formData, setFormData] = useState({
    idioma: 'es',
    tema: 'claro',
    notificaciones_email: true,
    zona_horaria: 'America/Guayaquil'
  });
  const [loading, setLoading] = useState(true);

  // Cargar preferencias al iniciar
  useEffect(() => {
    if (userEmail) {
      fetch(`http://localhost:3000/api/user/preferences/${userEmail}`)
        .then(res => res.json())
        .then(data => {
          setFormData(data);
          // Aplicar tema cargado
          if (onThemeChange) onThemeChange(data.tema === 'oscuro');
          setLoading(false);
        })
        .catch(err => console.error("Error cargando perfil:", err));
    }
  }, [userEmail]);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleThemeSelect = (theme) => {
      setFormData({ ...formData, tema: theme });
      // Aplicar cambio visual inmediato
      if (onThemeChange) onThemeChange(theme === 'oscuro');
  };

  const handleSave = () => {
    const payload = { ...formData, usuario_email: userEmail };
    
    fetch('http://localhost:3000/api/user/preferences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(() => alert('¡Preferencias guardadas correctamente!'))
    .catch(err => alert('Error al guardar preferencias'));
  };

  if (!userEmail) return <div className="p-10 text-center">Debes iniciar sesión para ver tu perfil.</div>;

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pt-32 pb-20 animate-fade-in-up">
      <div className="container mx-auto px-4 max-w-4xl">
        
        {/* Header Perfil */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 flex items-center gap-6 border-l-8" style={{ borderColor: 'var(--color-primary)' }}>
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 border-4 border-white shadow-sm">
            <User size={48} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-800">Mi Perfil</h1>
            <p className="text-gray-500 font-medium">{userEmail}</p>
            <div className="flex items-center gap-2 mt-2 text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full w-fit">
              <ShieldCheck size={14} /> Cuenta Activa
            </div>
          </div>
        </div>

        {/* Formulario de Preferencias */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gray-800 p-4 text-white font-bold flex items-center gap-2">
            Configuración de Cuenta (Tabla: preferencias_usuario)
          </div>
          
          <div className="p-8 space-y-8">
            
            {/* Idioma y Zona Horaria */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="flex items-center gap-2 font-bold text-gray-700 mb-3">
                  <Globe size={18} className="text-[var(--color-primary)]" /> Idioma de la Interfaz
                </label>
                <select 
                  name="idioma" 
                  value={formData.idioma} 
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-[var(--color-primary)] outline-none"
                >
                  <option value="es">Español (Latinoamérica)</option>
                  <option value="en">English (US)</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 font-bold text-gray-700 mb-3">
                  <Clock size={18} className="text-[var(--color-primary)]" /> Zona Horaria
                </label>
                <select 
                  name="zona_horaria" 
                  value={formData.zona_horaria} 
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-[var(--color-primary)] outline-none"
                >
                  <option value="America/Guayaquil">Guayaquil (GMT-5)</option>
                  <option value="America/New_York">New York (GMT-5)</option>
                  <option value="Europe/Madrid">Madrid (GMT+1)</option>
                </select>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Tema y Notificaciones */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="flex items-center gap-2 font-bold text-gray-700 mb-3">
                  <Moon size={18} className="text-[var(--color-primary)]" /> Tema Visual
                </label>
                <div className="flex gap-4">
                  {['claro', 'oscuro'].map(theme => (
                    <button
                      key={theme}
                      onClick={() => handleThemeSelect(theme)}
                      className={`flex-1 py-2 px-4 rounded-lg capitalize border-2 transition-all ${formData.tema === theme ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white font-bold' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 font-bold text-gray-700 mb-3">
                  <Bell size={18} className="text-[var(--color-primary)]" /> Notificaciones
                </label>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer" onClick={() => setFormData({...formData, notificaciones_email: !formData.notificaciones_email})}>
                  <div className={`w-12 h-6 rounded-full p-1 transition-colors ${formData.notificaciones_email ? 'bg-green-500' : 'bg-gray-300'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${formData.notificaciones_email ? 'translate-x-6' : 'translate-x-0'}`}></div>
                  </div>
                  <span className="text-sm text-gray-600">Recibir alertas por correo electrónico</span>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button 
                onClick={handleSave}
                className="w-full bg-[var(--color-primary)] hover:opacity-90 text-white font-bold py-4 rounded-xl shadow-lg flex justify-center items-center gap-2 transition-transform transform hover:-translate-y-1"
              >
                <Save size={20} /> Guardar Preferencias
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};