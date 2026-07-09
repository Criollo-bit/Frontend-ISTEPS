import React, { useState, useEffect } from 'react'; // ✅ Agregamos useEffect
import { MapPin, Phone, Mail, CheckCircle2, AlertCircle, Send, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { InteresadoService } from '../services/interesado.service'; 
// ✅ Importamos el servicio de transparencia
import { transparenciaService } from '../services/transparencia.service';

export const Contacto = () => {
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    email: '',
    telefono: '',
    mensaje: '',
    acepta_terminos: false
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: null });
  // ✅ Estado para guardar la URL del PDF dinámico
  const [pdfUrl, setPdfUrl] = useState(null);

  const contactPoints = [
    { area: "Secretaría Académica", num: "095 989 6729", raw: "593959896729" },
    { area: "Educación Continua", num: "093 915 3924", raw: "593939153924" },
    { area: "Soporte Técnico", num: "098 572 7047", raw: "593985727047" },
    { area: "Gestión de Pagos", num: "098 100 4890", raw: "593981004890" }
  ];

  // ✅ Efecto para buscar el PDF de protección de datos al cargar el componente
  useEffect(() => {
    const loadPolicyPdf = async () => {
      try {
        const data = await transparenciaService.getDocuments();
        const docs = Array.isArray(data) ? data : (data.results || []);
        
        // Buscamos el documento por su título exacto
        const policyDoc = docs.find(doc => 
          doc.titulo.toLowerCase().includes("protección de datos") || 
          doc.titulo.toLowerCase().includes("proteccion de datos")
        );

        if (policyDoc) {
          setPdfUrl(policyDoc.archivo_url || policyDoc.archivo);
        }
      } catch (error) {
        console.error("Error obteniendo PDF de política:", error);
      }
    };
    loadPolicyPdf();
  }, []);

  const handleWhatsApp = (number, area) => {
    const msg = encodeURIComponent(`Hola ISTEPS, deseo información sobre ${area}.`);
    window.open(`https://wa.me/${number}?text=${msg}`, '_blank');
  };

  const handleOutlook = () => {
    const email = "admisiones@isteps.edu.ec";
    const subject = encodeURIComponent("Consulta de Información - ISTEPS");
    const url = `https://outlook.office.com/mail/deeplink/compose?to=${email}&subject=${subject}`;
    window.open(url, '_blank');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.acepta_terminos) {
      setStatus({ ...status, error: "Debes aceptar la política de datos." });
      setTimeout(() => setStatus({ ...status, error: null }), 4000);
      return;
    }

    setStatus({ ...status, loading: true, error: null });

    try {
      const payload = { ...formData, curso_interes: null };
      await InteresadoService.registrarInteresado(payload);
      setStatus({ loading: false, success: true, error: null });
      setFormData({ nombres: '', apellidos: '', email: '', telefono: '', mensaje: '', acepta_terminos: false });
      setTimeout(() => setStatus(prev => ({ ...prev, success: false })), 6000);
    } catch (err) {
      setStatus({ loading: false, success: false, error: "Hubo un problema. Inténtalo de nuevo." });
      setTimeout(() => setStatus(prev => ({ ...prev, error: null })), 4000);
    }
  };

  return (
    <div className="min-h-screen py-16 animate-fade-in" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* TOASTS DE NOTIFICACIÓN */}
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] w-full max-w-md px-4 pointer-events-none">
          {status.success && (
            <div className="bg-emerald-600/95 backdrop-blur-md text-white px-8 py-5 rounded-3xl shadow-2xl flex flex-col items-center border border-white/20 animate-fade-in-up pointer-events-auto">
              <div className="bg-white/20 p-2 rounded-full mb-3">
                <CheckCircle2 size={32} className="animate-bounce" />
              </div>
              <span className="font-black text-center text-lg tracking-tight uppercase tracking-widest">¡Enviado con éxito!</span>
              <span className="text-sm opacity-90 font-medium text-center">Un asesor se pondrá en contacto pronto.</span>
            </div>
          )}
          {status.error && (
            <div className="bg-red-500/95 backdrop-blur-md text-white px-8 py-4 rounded-2xl shadow-xl flex items-center border border-white/20 animate-shake pointer-events-auto">
              <AlertCircle className="mr-3 shrink-0" />
              <span className="font-bold text-sm uppercase tracking-wide">{status.error}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-gray-100/50">
          
          {/* LADO IZQUIERDO: INFORMACIÓN */}
          <div className="lg:col-span-5 p-10 md:p-14 text-white flex flex-col justify-between relative"
               style={{ background: 'linear-gradient(145deg, #3d6e6d 0%, #244645 100%)' }}>
            
            <div className="relative z-10">
              <h2 className="text-5xl font-black mb-6 leading-[0.9] tracking-tighter">
                Hablemos de tu <br/>
                <span className="text-orange-200/80">futuro.</span>
              </h2>
              
              <div className="flex items-start gap-3 mb-12 p-3 -ml-3">
                <MapPin className="text-orange-200 shrink-0 mt-1" size={20} />
                <p className="text-teal-50/80 font-semibold leading-snug">
                  Juan Montalvo 7-49 y <br/> Presidente Córdova, Cuenca-Ecuador.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 mb-12">
                {contactPoints.map((item, idx) => (
                  <button key={idx} onClick={() => handleWhatsApp(item.raw, item.area)}
                    className="flex items-center justify-between bg-white/5 hover:bg-white/10 p-5 rounded-[2rem] border border-white/10 transition-all group active:scale-95">
                    <div className="text-left">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-teal-200/60 font-black mb-1">{item.area}</p>
                      <p className="text-xl font-black tracking-tight">{item.num}</p>
                    </div>
                    <div className="p-4 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500/20 transition-colors">
                      <Phone size={22} className="text-emerald-300" />
                    </div>
                  </button>
                ))}
              </div>

              <button onClick={handleOutlook} className="flex items-center gap-5 group w-full text-left bg-white/5 p-4 rounded-3xl border border-white/5 hover:border-white/20 transition-all">
                <div className="p-4 bg-white/10 rounded-2xl">
                  <Mail size={24} className="text-teal-200" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-teal-200/50 tracking-widest">Enviar Correo</p>
                  <span className="font-bold text-sm leading-none break-all uppercase">admisiones@isteps.edu.ec</span>
                </div>
              </button>
            </div>
            
            <div className="mt-16 opacity-10 font-black text-8xl tracking-tighter select-none uppercase tracking-widest">ISTEPS</div>
          </div>

          {/* LADO DERECHO: FORMULARIO + MAPA */}
          <div className="lg:col-span-7 p-10 md:p-14 bg-white flex flex-col">
            <div className="flex-grow">
              <h3 className="text-4xl font-black mb-10 text-slate-800 tracking-tighter">Envíanos un mensaje</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Nombres</label>
                    <input required type="text" className="w-full bg-slate-50/50 border-2 border-slate-100 p-4 rounded-3xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-600 outline-none transition-all font-bold text-slate-700" 
                      placeholder="Ej. Juan" value={formData.nombres} onChange={e => setFormData({...formData, nombres: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Apellidos</label>
                    <input required type="text" className="w-full bg-slate-50/50 border-2 border-slate-100 p-4 rounded-3xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-600 outline-none transition-all font-bold text-slate-700" 
                      placeholder="Ej. Perez" value={formData.apellidos} onChange={e => setFormData({...formData, apellidos: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Email</label>
                    <input required type="email" className="w-full bg-slate-50/50 border-2 border-slate-100 p-4 rounded-3xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-600 outline-none transition-all font-bold text-slate-700" 
                      placeholder="correo@ejemplo.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">WhatsApp</label>
                    <input required type="tel" className="w-full bg-slate-50/50 border-2 border-slate-100 p-4 rounded-3xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-600 outline-none transition-all font-bold text-slate-700" 
                      placeholder="0912345678" value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Tu Mensaje</label>
                  <textarea required rows="3" className="w-full bg-slate-50/50 border-2 border-slate-100 p-4 rounded-3xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-600 outline-none transition-all resize-none font-bold text-slate-700" 
                    placeholder="¿En qué podemos ayudarte?" value={formData.mensaje} onChange={e => setFormData({...formData, mensaje: e.target.value})}></textarea>
                </div>

                <div className="flex items-center gap-4 p-6 bg-slate-50 rounded-[2rem] border-2 border-slate-100/50 shadow-inner">
                  <input required type="checkbox" id="legal" className="w-6 h-6 rounded-xl border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
                    checked={formData.acepta_terminos} onChange={e => setFormData({...formData, acepta_terminos: e.target.checked})} />
                  <label htmlFor="legal" className="text-xs font-bold text-slate-500 cursor-pointer leading-tight italic">
                    He leído y acepto la <a 
                      href={pdfUrl || "#"} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={`text-teal-700 underline decoration-2 hover:text-teal-900 transition-colors ${!pdfUrl && 'pointer-events-none opacity-50'}`}
                    >Autorización de Tratamiento de Datos Personales</a>.
                  </label>
                </div>

                <button type="submit" disabled={status.loading}
                  className="w-full text-white font-black py-5 rounded-[2rem] hover:shadow-2xl active:scale-[0.97] transition-all flex justify-center items-center gap-3 uppercase tracking-[0.2em] shadow-lg disabled:opacity-50"
                  style={{ backgroundColor: '#407978' }}>
                  {status.loading ? 'Procesando...' : <>Enviar Mensaje <Send size={20} /></>}
                </button>
              </form>
            </div>

            <div className="mt-12 relative h-64 rounded-[3rem] overflow-hidden border-8 border-slate-50 shadow-2xl group">
              <iframe 
                title="Ubicación Oficial ISTEPS"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d996.1796494479961!2d-79.01002242467577!3d-2.897214262972077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91cd190078481e6b%3A0x966e82cdef8294ae!2sISTEPS!5e0!3m2!1ses-419!2sec!4v1772637626083!5m2!1ses-419!2sec" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
              <div className="absolute bottom-4 right-4">
                <button 
                  onClick={() => window.open('https://www.google.com/maps/dir//ISTEPS+Juan+Montalvo+7-45+Cuenca', '_blank')}
                  className="bg-white text-teal-800 px-6 py-3 rounded-2xl shadow-xl hover:bg-teal-50 transition-all flex items-center gap-2 text-xs font-black uppercase border-b-4 border-teal-100"
                >
                  Cómo llegar <ExternalLink size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};