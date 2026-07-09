import React, { useState } from 'react';
import { X, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';

export const LeadFormModal = ({ isOpen, onClose, onSubmit, careerTitle }) => {
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    email: '',
    telefono: '',
    acepta_terminos: false
  });

  // Estado solo para la notificación de error. El éxito lo manejará CareerDetail.
  const [errorMsg, setErrorMsg] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. Validar términos con notificación ROJA temporal centrada arriba
    if (!formData.acepta_terminos) {
      setErrorMsg('Por leyes de protección de datos, debes aceptar los términos para continuar.');
      setTimeout(() => setErrorMsg(null), 4000);
      return;
    }

    // 2. Transición INMEDIATA. Pasamos al padre sin trabar el flujo.
    setIsSubmitting(true);
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in-up">
      
      {/* NOTIFICACIÓN FLOTANTE DE ERROR (TOAST) */}
      {errorMsg && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-[100] flex items-center px-6 py-3 rounded-xl shadow-2xl transition-all animate-fade-in-up bg-red-500 text-white">
          <AlertCircle className="mr-2" size={20} />
          <span className="font-bold text-sm tracking-wide">{errorMsg}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden relative">
        <button onClick={onClose} disabled={isSubmitting} className="absolute top-3 right-3 p-2 text-white hover:bg-white/20 rounded-full z-10 transition-colors disabled:opacity-50">
          <X size={20} />
        </button>
        
        {/* Header con Color Primario Dinámico */}
        <div className="p-6 text-white text-center relative" style={{ backgroundColor: 'var(--color-primary)' }}>
          <h3 className="text-2xl font-black tracking-tight">¡Estás a un paso!</h3>
          <p className="text-sm opacity-90 mt-2 font-medium">
            Completa tus datos para desbloquear la información de: <br/>
            {/* CORRECCIÓN DE CONTRASTE: Fondo blanco puro y letras del color primario */}
            <span className="font-black text-lg block mt-3 px-4 py-2 bg-white rounded-lg shadow-md" style={{ color: 'var(--color-primary)' }}>
              {careerTitle}
            </span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Campos Personales - 2 Columnas */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nombres</label>
              <input required disabled={isSubmitting} type="text" className="w-full border border-gray-300 rounded-lg p-2.5 text-sm text-gray-900 bg-gray-50 focus:ring-2 focus:ring-[var(--color-secondary)] outline-none transition-all disabled:opacity-50" placeholder="Tus nombres" value={formData.nombres} onChange={e => setFormData({...formData, nombres: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Apellidos</label>
              <input required disabled={isSubmitting} type="text" className="w-full border border-gray-300 rounded-lg p-2.5 text-sm text-gray-900 bg-gray-50 focus:ring-2 focus:ring-[var(--color-secondary)] outline-none transition-all disabled:opacity-50" placeholder="Tus apellidos" value={formData.apellidos} onChange={e => setFormData({...formData, apellidos: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Correo Electrónico</label>
              <input required disabled={isSubmitting} type="email" className="w-full border border-gray-300 rounded-lg p-2.5 text-sm text-gray-900 bg-gray-50 focus:ring-2 focus:ring-[var(--color-secondary)] outline-none transition-all disabled:opacity-50" placeholder="ejemplo@correo.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Teléfono / Celular</label>
              <input required disabled={isSubmitting} type="tel" className="w-full border border-gray-300 rounded-lg p-2.5 text-sm text-gray-900 bg-gray-50 focus:ring-2 focus:ring-[var(--color-secondary)] outline-none transition-all disabled:opacity-50" placeholder="xxxxxxxxxx" value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})} />
            </div>
          </div>

          {/* Caja Legal (Scrollable) */}
          <div className="mt-6 border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
            <div className="bg-gray-100 px-3 py-2 flex items-center gap-2 border-b border-gray-200">
              <ShieldCheck size={14} className="text-gray-700" />
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Protección de Datos Personales</span>
            </div>
            <div className="h-40 overflow-y-auto p-4 text-[11px] text-gray-800 leading-relaxed space-y-3 scrollbar-thin scrollbar-thumb-gray-300">
              <p className="font-bold text-center uppercase text-[12px] text-gray-900">AUTORIZACIÓN TRATAMIENTO DE DATOS PERSONALES INTERESADOS</p>
              
              <p>Estimado interesado, el Instituto Superior Tecnológico de la Economía Social, Popular y Solidaria en adelante “ISTEPS” tratará los datos personales y sensibles que constan en el presente formulario necesarios para la “Gestión de Admisiones” conforme a:</p>
              
              <p><strong>Datos personales:</strong> Número de cédula, nombres, apellidos, país, provincia cantón y parroquia de residencia, teléfono y correo electrónico.</p>
              
              <p><strong>Finalidades del tratamiento:</strong> a) Verificar la identidad del titular (interesado) por los medios designados para el efecto. b) Gestionar las consultas o peticiones del titular a través de nuestros canales de atención física o virtual tales como WhatsApp, correo, etc. c) Enviar publicidad de las ofertas académicas, cursos de educación continua, que el titular muestre interés, o desea conocer detalles del programa. d) Atender y gestionar el proceso de preinscripción e inscripción a cualquier servicio educativo ofrecido por el ISTEPS, tales como cursos, carreras, etc. f) Mantener contacto con el interesado para darle a conocer sobre las nuevas carreras o cursos que el ISTEPS ofrezca en el futuro.</p>
              
              <p><strong>Medidas de Protección:</strong> El tratamiento de los datos personales se realizará de acuerdo con lo establecido en la Ley Orgánica de Protección de Datos Personales, su reglamento y la <a href="https://isteps-my.sharepoint.com/:b:/g/personal/soporte_isteps_edu_ec/IQCL3HRCb3JmSqeZBWj4CTEBARIqTG9NRUsHb0feurRwKaE?e=DuRAWw" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-secondary)' }} className="font-bold hover:underline">Política de Privacidad y Protección de Datos Personales del ISTEPS</a> donde se detallan las medidas técnicas y organizativas adecuadas para preservar la confidencialidad, integridad y disponibilidad de los datos personales tratados.</p>
              
              <p><strong>Base legal:</strong> La base que legitima el tratamiento es el consentimiento expreso brindado por el interesado (titular de datos), en el presente documento.</p>
              
              <p><strong>Conservación:</strong> Los datos personales serán conservados exclusivamente por el tiempo necesario para cumplir con las finalidades descritas, o el tiempo exigido por normas legales aplicables. Una vez cumplidas las finalidades, los datos serán eliminados o anonimizados.</p>
              
              <p><strong>Derechos:</strong> El titular de los datos personales puede ejercer los derechos de acceso, eliminación, rectificación y actualización, oposición, suspensión, portabilidad. Asimismo, el titular de los datos personales podrá revocar en cualquier momento los consentimientos otorgados, en los casos que aplique, a través de nuestros canales de atención:</p>
              
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>En su matriz:</strong> Juan Montalvo 7-49 y Presidente Córdova Cuenca - Ecuador</li>
                <li><strong>Correo Electrónico:</strong> protecciondedatos@isteps.edu.ec</li>
                <li><strong>Al número de contacto:</strong> +(593)963041394</li>
              </ul>
              
              <p><strong>Autorización:</strong> Declaro que se me ha informado de forma clara, completa y comprensible sobre el tratamiento de mis datos personales. He leído y autorizo de manera libre, específica, inequívoca e informada al ISTEPS a realizar el tratamiento de mis datos personales conforme lo establecido en el presente documento.</p>
            </div>
          </div>

          {/* Checkbox Obligatorio */}
          <div className="flex items-start gap-3 mt-3">
            <input 
              required 
              disabled={isSubmitting}
              type="checkbox" 
              id="aceptaTerminos"
              className="mt-0.5 w-4 h-4 text-[var(--color-secondary)] focus:ring-[var(--color-secondary)] border-gray-300 rounded cursor-pointer disabled:opacity-50"
              checked={formData.acepta_terminos}
              onChange={e => setFormData({...formData, acepta_terminos: e.target.checked})}
            />
            <label htmlFor="aceptaTerminos" className="text-sm font-bold text-gray-800 cursor-pointer select-none">
              He leído y acepto la autorización para el tratamiento de mis datos personales.
            </label>
          </div>
          
          {/* Botón de Enviar */}
          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full py-3.5 rounded-xl font-black tracking-widest uppercase text-white shadow-xl mt-6 flex justify-center items-center transition-all ${isSubmitting ? 'opacity-80 cursor-wait' : 'hover:-translate-y-1 hover:shadow-2xl'}`}
            style={{ backgroundColor: 'var(--color-secondary)' }}
          >
            {isSubmitting ? 'Procesando...' : <>Continuar <ArrowRight size={20} className="ml-2"/></>}
          </button>
        </form>
      </div>
    </div>
  );
};