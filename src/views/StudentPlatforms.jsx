import React, { useState, useEffect } from 'react';
import { BookOpen, Settings, Headset, Library, Bell, AlertCircle, Megaphone, CalendarCheck, ArrowRight, X, Mail, Users } from 'lucide-react';

export const StudentPlatforms = ({ userRole }) => {
  const [notice, setNotice] = useState(null);

  // Intentamos obtener el nombre del correo, si no hay, usamos un nombre predeterminado amigable
  const userEmail = localStorage.getItem('user_email') || '';
  const userName = userEmail ? userEmail.split('@')[0] : 'Steven';

  useEffect(() => {
    // Lógica original de comunicados emulados
    fetch('http://localhost:3000/api/student-message')
        .then(res => res.json())
        .then(data => { if (data.isActive) setNotice(data); })
        .catch(err => console.error("Error avisos:", err));
  }, []);

  return (
    <>
      {/* MODAL DE AVISO URGENTE (Lógica React original mantenida) */}
      {notice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
           <div className="bg-[var(--color-bg)] border border-[var(--color-primary)]/20 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden relative transform transition-all scale-100 animate-fade-in-up">
              <div className="p-6 flex items-start justify-between relative z-10" style={{ backgroundColor: 'var(--color-primary)' }}>
                 <div className="flex items-center gap-3 text-white">
                    <div className="bg-white/20 p-2 rounded-xl"><Bell size={24} /></div>
                    <h3 className="text-xl font-bold">Comunicado Institucional</h3>
                 </div>
                 <button onClick={() => setNotice(null)} className="text-white/80 hover:text-white transition"><X size={24} /></button>
              </div>
              <div className="p-0">
                 {notice.image && <div className="w-full h-48 overflow-hidden bg-black/5 border-b border-black/10"><img src={notice.image} alt="Aviso" className="w-full h-full object-cover" /></div>}
                 <div className="p-8 bg-[var(--color-bg)]">
                    <h4 className="text-2xl font-black mb-4" style={{ color: 'var(--color-primary)' }}>{notice.title}</h4>
                    <div className="text-gray-700 font-medium text-base leading-relaxed whitespace-pre-line">{notice.message}</div>
                    <button onClick={() => setNotice(null)} className="mt-8 w-full text-white font-bold py-4 rounded-2xl transition shadow-lg hover:shadow-xl active:scale-95" style={{ backgroundColor: 'var(--color-primary)' }}>
                       Entendido
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* CONTENIDO PRINCIPAL DEL DASHBOARD */}
      <div className="min-h-screen py-10 transition-colors duration-500" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* BANNER DE BIENVENIDA */}
          <div className="rounded-[32px] p-10 text-white flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden shadow-xl" style={{ backgroundColor: 'var(--color-secondary)' }}>
            <div className="relative z-10 w-full">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 capitalize">¡Bienvenido, {userName}!</h2>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl">
                Desde aquí puedes acceder a tus clases virtuales y gestionar tu información académica de forma sencilla.
              </p>
            </div>
            {/* Elementos decorativos abstractos */}
            <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full blur-3xl opacity-60" style={{ backgroundColor: 'var(--color-primary)' }}></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* COLUMNA IZQUIERDA (PLATAFORMAS Y HERRAMIENTAS) */}
            <div className="lg:col-span-2 space-y-10">
              
              <section>
                <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--color-primary)' }}>Plataformas Principales</h3>
                <div className="grid gap-6">
                  
                  {/* TARJETA EVA */}
                  <div className="bg-[var(--color-bg)] p-8 rounded-[32px] shadow-lg border border-[var(--color-secondary)]/20 hover:border-[var(--color-secondary)] transition-all flex flex-col md:flex-row items-center gap-8 group">
                    <div className="w-24 h-24 rounded-3xl flex items-center justify-center shrink-0 bg-[var(--color-secondary)]/10" style={{ color: 'var(--color-secondary)' }}>
                      <BookOpen size={48} className="transform group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h4 className="text-3xl font-bold mb-2" style={{ color: 'var(--color-secondary)' }}>EVA</h4>
                      <p className="text-gray-600 font-medium text-lg mb-6">Entorno Virtual de Aprendizaje: Accede a tus cursos, materiales de estudio y tareas.</p>
                      <button 
                        onClick={() => alert('Abriendo EVA...')}
                        className="inline-flex items-center justify-center gap-3 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg hover:brightness-110 active:scale-95" 
                        style={{ backgroundColor: 'var(--color-secondary)' }}
                      >
                        Ingresar al EVA <ArrowRight size={24} />
                      </button>
                    </div>
                  </div>

                  {/* TARJETA SGA */}
                  <div className="bg-[var(--color-bg)] p-8 rounded-[32px] shadow-lg border border-[var(--color-primary)]/20 hover:border-[var(--color-primary)] transition-all flex flex-col md:flex-row items-center gap-8 group">
                    <div className="w-24 h-24 rounded-3xl flex items-center justify-center shrink-0 bg-[var(--color-primary)]/10" style={{ color: 'var(--color-primary)' }}>
                      <Settings size={48} className="transform group-hover:rotate-90 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h4 className="text-3xl font-bold mb-2" style={{ color: 'var(--color-primary)' }}>SGA</h4>
                      <p className="text-gray-600 font-medium text-lg mb-6">Sistema de Gestión Académica: Consulta tus notas, matrículas y documentos oficiales.</p>
                      <button 
                        onClick={() => alert('Abriendo SGA...')}
                        className="inline-flex items-center justify-center gap-3 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg hover:brightness-110 active:scale-95" 
                        style={{ backgroundColor: 'var(--color-primary)' }}
                      >
                        Ingresar al SGA <ArrowRight size={24} />
                      </button>
                    </div>
                  </div>

                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--color-primary)' }}>Herramientas y Recursos</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  
                  {/* SOPORTE TÉCNICO */}
                  <button className="flex items-center gap-5 p-6 bg-[var(--color-bg)] border border-[var(--color-primary)]/10 rounded-2xl hover:border-[var(--color-accent)] transition-all text-left group shadow-md hover:shadow-lg">
                    <div className="w-14 h-14 bg-[var(--color-accent)]/10 group-hover:bg-[var(--color-accent)]/20 rounded-xl flex items-center justify-center shrink-0 transition-colors" style={{ color: 'var(--color-accent)' }}>
                      <Headset size={28} />
                    </div>
                    <div>
                      <p className="font-bold text-xl text-gray-800 group-hover:text-[var(--color-accent)] transition-colors">Soporte Técnico</p>
                      <p className="text-sm text-gray-600 font-medium">Ayuda con tus cuentas y acceso</p>
                    </div>
                  </button>
                  
                  {/* BIBLIOTECA VIRTUAL */}
                  <button className="flex items-center gap-5 p-6 bg-[var(--color-bg)] border border-[var(--color-primary)]/10 rounded-2xl hover:border-[var(--color-accent)] transition-all text-left group shadow-md hover:shadow-lg">
                    <div className="w-14 h-14 bg-[var(--color-accent)]/10 group-hover:bg-[var(--color-accent)]/20 rounded-xl flex items-center justify-center shrink-0 transition-colors" style={{ color: 'var(--color-accent)' }}>
                      <Library size={28} />
                    </div>
                    <div>
                      <p className="font-bold text-xl text-gray-800 group-hover:text-[var(--color-accent)] transition-colors">Biblioteca Virtual</p>
                      <p className="text-sm text-gray-600 font-medium">Libros y artículos digitales</p>
                    </div>
                  </button>

                  {/* CORREO INSTITUCIONAL (NUEVO) */}
                  <a 
                    href="https://outlook.office.com/mail/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-5 p-6 bg-[var(--color-bg)] border border-[var(--color-primary)]/10 rounded-2xl hover:border-blue-500 transition-all text-left group shadow-md hover:shadow-lg"
                  >
                    <div className="w-14 h-14 bg-blue-500/10 group-hover:bg-blue-500/20 rounded-xl flex items-center justify-center shrink-0 transition-colors text-blue-600">
                      <Mail size={28} />
                    </div>
                    <div>
                      <p className="font-bold text-xl text-gray-800 group-hover:text-blue-600 transition-colors">Correo Institucional</p>
                      <p className="text-sm text-gray-600 font-medium">Outlook 365</p>
                    </div>
                  </a>

                  {/* MICROSOFT TEAMS (NUEVO) */}
                  <a 
                    href="https://teams.microsoft.com/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-5 p-6 bg-[var(--color-bg)] border border-[var(--color-primary)]/10 rounded-2xl hover:border-indigo-600 transition-all text-left group shadow-md hover:shadow-lg"
                  >
                    <div className="w-14 h-14 bg-indigo-600/10 group-hover:bg-indigo-600/20 rounded-xl flex items-center justify-center shrink-0 transition-colors text-indigo-600">
                      <Users size={28} />
                    </div>
                    <div>
                      <p className="font-bold text-xl text-gray-800 group-hover:text-indigo-600 transition-colors">Microsoft Teams</p>
                      <p className="text-sm text-gray-600 font-medium">Clases y reuniones</p>
                    </div>
                  </a>

                </div>
              </section>

            </div>

            {/* COLUMNA DERECHA (NOTIFICACIONES EMULADAS) */}
            <aside className="space-y-8">
              <section>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: 'var(--color-primary)' }}>
                  <Bell size={28} />
                  Notificaciones
                </h3>
                <div className="bg-[var(--color-bg)] rounded-[32px] p-6 shadow-lg border border-[var(--color-primary)]/10 space-y-4">
                  
                  <div className="flex gap-4 p-5 rounded-2xl bg-[#CA6C4E]/10 hover:bg-[#CA6C4E]/20 transition-colors">
                    <div className="shrink-0 w-12 h-12 bg-[#CA6C4E]/20 text-[#CA6C4E] rounded-full flex items-center justify-center">
                      <AlertCircle size={24} />
                    </div>
                    <div>
                      <p className="text-lg font-bold leading-tight text-gray-900">Mantenimiento EVA</p>
                      <p className="text-sm text-gray-700 mt-1 font-medium">Sábado 22 de Junio: El sistema estará fuera de línea de 22:00 a 02:00.</p>
                      <p className="text-xs text-gray-500 mt-3 font-bold uppercase tracking-wider">Actualizado hace 1 hora</p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-5 rounded-2xl bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 transition-colors">
                    <div className="shrink-0 w-12 h-12 bg-[var(--color-primary)]/20 text-[var(--color-primary)] rounded-full flex items-center justify-center">
                      <Megaphone size={24} />
                    </div>
                    <div>
                      <p className="text-lg font-bold leading-tight text-gray-900">Proceso de Becas</p>
                      <p className="text-sm text-gray-700 mt-1 font-medium">Se habilitó el formulario para renovación de becas para el ciclo 2024-II.</p>
                      <p className="text-xs text-gray-500 mt-3 font-bold uppercase tracking-wider">Hace 5 horas</p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-5 rounded-2xl bg-[var(--color-secondary)]/10 hover:bg-[var(--color-secondary)]/20 transition-colors">
                    <div className="shrink-0 w-12 h-12 bg-[var(--color-secondary)]/20 text-[var(--color-secondary)] rounded-full flex items-center justify-center">
                      <CalendarCheck size={24} />
                    </div>
                    <div>
                      <p className="text-lg font-bold leading-tight text-gray-900">Inicio de Ciclo</p>
                      <p className="text-sm text-gray-700 mt-1 font-medium">Bienvenida oficial a todos los estudiantes de las sedes rurales.</p>
                      <p className="text-xs text-gray-500 mt-3 font-bold uppercase tracking-wider">Ayer</p>
                    </div>
                  </div>

                  <button className="w-full py-4 text-sm font-bold hover:text-[var(--color-primary)] transition-colors text-center border-t border-[var(--color-primary)]/10 mt-2 uppercase tracking-wide opacity-60 hover:opacity-100" style={{ color: 'var(--color-primary)' }}>
                    Ver todas las noticias
                  </button>
                </div>
              </section>
            </aside>

          </div>
        </div>
      </div>
    </>
  );
};