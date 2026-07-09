import React, { useState, useEffect } from 'react';
import { Bell, Check, Trash2, AlertCircle, Info, ShieldAlert } from 'lucide-react';

export const NotificationDropdown = ({ userEmail }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Cargar notificaciones
  const fetchNotifications = () => {
    if (!userEmail) return;
    // CAMBIADO: Puerto 8000 y ruta unificada de la API
    fetch(`http://127.0.0.1:8000/api/academico/notificaciones/${userEmail}/`) 
      .then(res => {
        if(!res.ok) return []; // Si no existe el endpoint, devolvemos lista vacía sin error
        return res.json();
      })
      .then(data => {
        setNotifications(Array.isArray(data) ? data : []);
        setUnreadCount(Array.isArray(data) ? data.filter(n => !n.leida).length : 0);
      })
      .catch(err => console.log("Notificaciones no disponibles aún."));
  };

  useEffect(() => {
    fetchNotifications();
    // Opcional: Polling cada 30 seg para ver nuevas alertas
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, [userEmail]);

  // Marcar como leída
  const markAsRead = (id) => {
    fetch(`http://localhost:3000/api/notifications/${id}/read`, { method: 'PUT' })
      .then(() => fetchNotifications());
  };

  // Borrar
  const deleteNotif = (id) => {
    fetch(`http://localhost:3000/api/notifications/${id}`, { method: 'DELETE' })
      .then(() => fetchNotifications());
  };

  const getIcon = (type) => {
    switch(type) {
      case 'seguridad': return <ShieldAlert size={16} className="text-red-500" />;
      case 'academico': return <Info size={16} className="text-blue-500" />;
      default: return <AlertCircle size={16} className="text-yellow-500" />;
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
      >
        <Bell size={24} className="text-[var(--color-primary)]" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full animate-pulse border-2 border-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          {/* Overlay para cerrar al hacer click afuera */}
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
          
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-fade-in-up">
            <div className="bg-[var(--color-primary)] p-3 text-white font-bold text-sm flex justify-between items-center">
              <span>Notificaciones</span>
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">{unreadCount} nuevas</span>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-gray-400 text-sm">
                  No tienes notificaciones.
                </div>
              ) : (
                notifications.map(notif => (
                  <div 
                    key={notif.id} 
                    className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors ${!notif.leida ? 'bg-blue-50/50' : ''}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">{getIcon(notif.tipo)}</div>
                      <div className="flex-1">
                        <h4 className={`text-sm ${!notif.leida ? 'font-bold text-gray-800' : 'font-medium text-gray-600'}`}>
                          {notif.titulo}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1 leading-snug">
                          {notif.mensaje}
                        </p>
                        <div className="flex gap-2 mt-2">
                          {!notif.leida && (
                            <button onClick={() => markAsRead(notif.id)} className="text-[10px] text-blue-600 font-bold flex items-center gap-1 hover:underline">
                              <Check size={12} /> Marcar leída
                            </button>
                          )}
                          <button onClick={() => deleteNotif(notif.id)} className="text-[10px] text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors">
                            <Trash2 size={12} /> Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="bg-gray-50 p-2 text-center border-t border-gray-100">
              <button onClick={() => setIsOpen(false)} className="text-xs font-bold text-gray-500 hover:text-[var(--color-primary)]">
                Cerrar
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};