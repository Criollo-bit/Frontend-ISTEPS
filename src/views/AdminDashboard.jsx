import React, { useState, useEffect } from 'react';
import { Save, RotateCcw, X, PaintBucket, AlertTriangle, MessageSquare, ChevronLeft, Shield, LogOut } from 'lucide-react';

// ✅ IMPORTACIÓN DEL SERVICE MAESTRO
import { AdminService } from '../services/admin.service';

// Este es el tema por defecto que usaremos para el reset
const defaultTheme = {
  primary: '#407978',
  secondary: '#608045', 
  accent: '#CA6C4E',
  yellow: '#EAA638',
  background: '#F8F5E6'
};

export const AdminDashboard = ({ currentTheme, onThemeChange, onResetTheme, onLogout, setView, onModalUpdate }) => {
  const [colors, setColors] = useState(currentTheme);
  const [modalConfig, setModalConfig] = useState({ isActive: false, title: '', message: '' });
  const [themeStatus, setThemeStatus] = useState('');
  const [modalStatus, setModalStatus] = useState('');

  // 1. Cargar estado del modal al iniciar desde Django
  useEffect(() => {
    const fetchConfig = async () => {
        try {
            const data = await AdminService.getEmergencyConfig();
            if (data.title) setModalConfig({ isActive: data.isActive, title: data.title, message: data.message });
        } catch (err) {
            setThemeStatus("Error: No se pudo sincronizar con el servidor Django.");
        }
    };
    fetchConfig();
  }, []);

  // Sincronizar colores si App.jsx los actualiza
  useEffect(() => {
    setColors(currentTheme);
  }, [currentTheme]);

  // --- Funciones de Temas ---
  const handleColorChange = (e) => {
    setColors({ ...colors, [e.target.name]: e.target.value });
  };

  const handleSaveTheme = async () => {
    setThemeStatus('Guardando cambios en la identidad visual...');
    try {
      // Guardamos en el backend (Persistencia real)
      await AdminService.saveTheme(colors);
      // Actualizamos el estado global de la app inmediatamente
      onThemeChange(colors); 
      setThemeStatus('¡Identidad visual actualizada con éxito!');
      setTimeout(() => setThemeStatus(''), 3000);
    } catch (error) {
      setThemeStatus('Error al guardar el tema en el servidor.');
    }
  };

  const handleResetTheme = () => {
    setColors(defaultTheme);
    onThemeChange(defaultTheme);
    setThemeStatus('Colores restaurados. No olvide "Aplicar Tema" para guardar.');
  };

  // --- Funciones de Modales ---
  const handleModalSave = async () => {
    setModalStatus('Sincronizando aviso de emergencia...');
    try {
      await AdminService.updateEmergency(modalConfig);
      onModalUpdate(modalConfig); // Notifica a App.jsx
      setModalStatus('¡Modal de emergencia guardado y activo!');
      setTimeout(() => setModalStatus(''), 3000);
    } catch (error) {
      setModalStatus('Fallo al actualizar el aviso global.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-10 font-sans">
      <div className="flex justify-between items-center mb-6">
          <button onClick={() => setView('home')} className="flex items-center text-gray-600 hover:text-blue-500 transition font-bold text-sm">
            <ChevronLeft size={18} className="mr-2" /> Volver al Sitio
          </button>
          <button onClick={onLogout} className="flex items-center text-red-500 hover:text-red-700 transition font-bold text-sm">
            Cerrar Sesión <LogOut size={18} className="ml-2" />
          </button>
      </div>

      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-10 border-t-4 border-[#407978]">
        
        <h1 className="text-3xl font-black text-gray-800 mb-8 flex items-center">
          <Shield size={32} className="mr-3 text-[#407978]" /> Panel de Control Maestro
        </h1>

        {/* CONTROLES DE TEMA DINÁMICO */}
        <div className="mb-10 p-6 border rounded-xl bg-gray-50">
          <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center"><PaintBucket size={20} className="mr-2 text-blue-600" /> Control de Apariencia Web</h2>
          <p className="text-sm font-medium text-gray-500 mb-4 italic">Estado: <span className="text-blue-600 font-bold">{themeStatus}</span></p>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {Object.keys(defaultTheme).map((key) => (
              <div key={key}>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2 tracking-widest">{key}</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="color" 
                    name={key} 
                    value={colors[key] || defaultTheme[key]} 
                    onChange={handleColorChange} 
                    className="h-10 w-full rounded cursor-pointer border border-gray-300 shadow-sm"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-end gap-4">
            <button 
              onClick={handleResetTheme} 
              className="flex items-center text-gray-500 hover:text-red-500 border border-gray-300 px-4 py-2 rounded-lg transition font-bold"
            >
              <RotateCcw size={16} className="mr-2" /> Restaurar ISTEPS
            </button>
            <button 
              onClick={handleSaveTheme} 
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-bold flex items-center transition shadow-lg"
            >
              <Save size={18} className="mr-2" /> Aplicar Identidad
            </button>
          </div>
        </div>

        {/* CONTROLES DE MODAL EMERGENTE */}
        <div className="p-6 border rounded-xl bg-red-50 border-red-200 shadow-sm">
          <h2 className="text-xl font-bold text-red-700 mb-4 flex items-center"><AlertTriangle size={20} className="mr-2" /> Aviso Global de Emergencia (Público)</h2>
          <p className="text-sm font-medium text-gray-500 mb-4 italic">Estado: <span className="text-red-600 font-bold">{modalStatus}</span></p>
          
          <div className="mb-4">
            <label className="flex items-center text-sm font-bold text-gray-700 cursor-pointer">
              <input 
                type="checkbox" 
                checked={modalConfig.isActive}
                onChange={(e) => setModalConfig({ ...modalConfig, isActive: e.target.checked })}
                className="w-5 h-5 text-red-600 border-gray-300 rounded focus:ring-red-500 mr-3"
              />
              Activar Bloqueo de Pantalla con este Aviso
            </label>
          </div>

          <div className="space-y-4">
              <div>
              <label className="block text-xs font-black text-gray-400 uppercase mb-1">Título del Comunicado</label>
              <input 
                type="text" 
                value={modalConfig.title} 
                onChange={(e) => setModalConfig({ ...modalConfig, title: e.target.value })}
                className="w-full border border-gray-300 p-3 rounded-lg font-bold text-[#407978]"
                placeholder="Ej: Suspensión de Clases por Clima"
              />
              </div>
              <div>
              <label className="block text-xs font-black text-gray-400 uppercase mb-1">Mensaje Detallado</label>
              <textarea 
                rows="3"
                value={modalConfig.message} 
                onChange={(e) => setModalConfig({ ...modalConfig, message: e.target.value })}
                className="w-full border border-gray-300 p-3 rounded-lg text-sm text-gray-600 resize-none"
                placeholder="Escriba las instrucciones para estudiantes y docentes..."
              />
              </div>
          </div>

          <div className="mt-6 text-right">
              <button 
                onClick={handleModalSave} 
                className="bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-lg font-bold flex items-center ml-auto transition shadow-lg"
              >
                <MessageSquare size={18} className="mr-2" /> Sincronizar Aviso Global
              </button>
          </div>
        </div>

      </div>
    </div>
  );
};