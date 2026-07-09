import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, GraduationCap, Clock, Shield, DollarSign, 
  Calendar, Zap, CreditCard, MapPin, CheckSquare, CheckCircle 
} from 'lucide-react';
import { OfertaService } from '../services/oferta.service';

// --- COMPONENTE DE TARJETA DE DETALLES Y COSTOS ---
const InfoAndCostCard = ({ data, fallbackCosts }) => {
  const matricula = data?.costo_matricula || fallbackCosts.matricula;
  const ciclo = data?.costo_total || fallbackCosts.ciclo; 
  const mensualidades = data?.cuotas || fallbackCosts.cuotas; 
  const montoCuota = (ciclo / mensualidades).toFixed(2);

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border-t-4 mb-8" style={{borderColor: 'var(--color-secondary)'}}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
        
        {/* COLUMNA 1: DETALLES */}
        <div className="pr-0 lg:pr-8">
          <h2 className="text-xl font-extrabold mb-6 flex items-center text-gray-800">
            <GraduationCap size={24} className="mr-2" style={{color: 'var(--color-primary)'}} />
            Detalles y Logística
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[var(--color-primary)] transition-colors">
              <Clock size={20} className="text-gray-400 mb-2"/>
              <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Duración</span>
              <span className="font-bold text-sm block text-gray-800">
                {data?.duracion_valor ? `${data.duracion_valor} ${data.unidad_duracion === 'anios' ? 'Años' : 'Horas'}` : 'Pendiente'}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[var(--color-primary)] transition-colors">
              <MapPin size={20} className="text-gray-400 mb-2"/>
              <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Modalidad</span>
              <span className="font-bold text-sm block text-gray-800">{data?.modalidad_display || 'Pendiente'}</span>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[var(--color-primary)] transition-colors">
              <Shield size={20} className="text-gray-400 mb-2"/>
              <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Jornada</span>
              <span className="font-bold text-sm block text-gray-800">{data?.jornada_display || 'Pendiente'}</span>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[var(--color-primary)] transition-colors">
              <GraduationCap size={20} className="text-gray-400 mb-2"/>
              <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Título</span>
              <span className="font-bold text-sm block text-gray-800">{data?.titulo_obtenido || 'Pendiente'}</span>
            </div>
          </div>
        </div>

        {/* COLUMNA 2: FINANZAS */}
        <div className="pt-6 lg:pt-0 lg:pl-8">
          <h2 className="text-xl font-extrabold mb-6 flex items-center text-gray-800">
            <DollarSign size={24} className="mr-2" style={{color: 'var(--color-accent)'}} />
            Inversión y Finanzas
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-gray-700 pb-2 border-b border-gray-100">
              <span className="flex items-center text-sm font-medium"><CreditCard size={16} className="mr-2 text-gray-400"/> Matrícula Única:</span>
              <span className="text-xl font-black" style={{color: 'var(--color-primary)'}}>${matricula}</span>
            </div>
            <div className="flex justify-between items-center text-gray-700 pb-2 border-b border-gray-100">
              <span className="flex items-center text-sm font-medium"><Calendar size={16} className="mr-2 text-gray-400"/> Costo Total del Ciclo:</span>
              <span className="text-xl font-black" style={{color: 'var(--color-primary)'}}>${ciclo}</span>
            </div>
            
            <div className="bg-orange-50/50 p-5 rounded-xl border border-orange-100 relative overflow-hidden">
               <div className="absolute -right-6 -top-6 w-16 h-16 bg-orange-100 rounded-full opacity-50"></div>
               
               <span className="block text-[10px] font-black mb-2 uppercase tracking-widest text-orange-600">Opciones de Financiamiento:</span>
               <div className="flex justify-between items-end text-gray-800 relative z-10">
                 <div>
                    <span className="text-lg font-extrabold block">{mensualidades} Cuotas</span>
                    <span className="text-[10px] font-bold text-white bg-green-500 px-2 py-0.5 rounded-md uppercase tracking-wide shadow-sm">¡Sin Intereses!</span>
                 </div>
                 <div className="text-right">
                    <span className="text-3xl font-black block leading-none" style={{color: 'var(--color-accent)'}}>${montoCuota}</span>
                    <span className="text-[9px] text-gray-500 font-medium">Monto mensual</span>
                 </div>
               </div>
            </div>
            
             <div className="pt-1">
                <p className="text-xs font-medium flex items-start text-gray-600 leading-snug">
                    <CheckSquare size={14} className="mr-2 text-green-500 flex-shrink-0 mt-0.5"/>
                    Acceso a laboratorios especializados y convenios internacionales.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CareerDetail = ({ career, viewCounts, onBack }) => {
  const [activeTab, setActiveTab] = useState('presentacion');
  
  const [careerData, setCareerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    const loadCareerDetails = async () => {
      if (career?.id) {
        setLoading(true);
        const data = await OfertaService.getById(career.id);
        setCareerData(data);
        setLoading(false);
      }
    };
    loadCareerDetails();

    const timer = setTimeout(() => setShowToast(false), 4000);
    return () => clearTimeout(timer);
  }, [career]);

  const fallbackDetails = {
    coordinator: {
      name: "Coordinador por designar",
      title: "Autoridad Académica",
      subtitle: "ISTEPS",
    },
    costs: { matricula: 80, ciclo: 780, cuotas: 5 },
    stats: { total: viewCounts[career?.id] || 768, today: 11 }
  };

  const formatCargo = (cargoString) => {
    if (!cargoString) return '';
    return cargoString
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const renderTabContent = () => {
    if (loading) return <div className="p-10 text-center font-bold text-[var(--color-primary)] animate-pulse">Cargando información del programa...</div>;

    switch (activeTab) {
      case 'presentacion':
        return (
          <div className="animate-fade-in-up">
            <div className="space-y-6 text-base text-gray-600 leading-relaxed text-justify font-light w-full">
              {careerData?.presentacion ? (
                <div dangerouslySetInnerHTML={{ __html: careerData.presentacion }} />
              ) : (
                <p className="text-gray-500 italic">No hay información de presentación disponible.</p>
              )}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
               {/* BOTÓN WHATSAPP ACTUALIZADO */}
               <a 
                href="https://api.whatsapp.com/send/?phone=593959896729&text=Hola%2C+quiero+informaci%C3%B3n+sobre+las+carreras+de+ISTEPS&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center text-sm uppercase tracking-wider flex-1"
                style={{ backgroundColor: 'var(--color-primary)' }}
               >
                 ¡Regístrate Ahora!
               </a>
               <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 px-8 rounded-lg shadow-sm transition-all flex items-center justify-center text-sm uppercase tracking-wider flex-1">
                 <Calendar size={18} className="mr-2"/> Requisitos y Fechas
               </button>
            </div>
          </div>
        );
      case 'modalidad': 
        return (
          <div className="animate-fade-in-up w-full">
             <div className="overflow-x-auto w-full">
               <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                 <tbody>
                   <tr className="border-b border-gray-200">
                     <td className="py-4 px-6 font-bold text-gray-800 bg-gray-50 w-1/4">Título:</td>
                     <td className="py-4 px-6 text-gray-600">{careerData?.titulo_obtenido || 'Pendiente'}</td>
                   </tr>
                   <tr className="border-b border-gray-200">
                     <td className="py-4 px-6 font-bold text-gray-800 bg-gray-50">Resolución:</td>
                     <td className="py-4 px-6 text-gray-600">{careerData?.resolucion || 'Pendiente'}</td>
                   </tr>
                   <tr className="border-b border-gray-200">
                     <td className="py-4 px-6 font-bold text-gray-800 bg-gray-50">Duración:</td>
                     <td className="py-4 px-6 text-gray-600">
                       {careerData?.duracion_valor ? `${careerData.duracion_valor} ${careerData.unidad_duracion === 'anios' ? 'Años' : 'Horas'}` : 'Pendiente'}
                     </td>
                   </tr>
                   <tr className="border-b border-gray-200">
                     <td className="py-4 px-6 font-bold text-gray-800 bg-gray-50">Modalidad:</td>
                     <td className="py-4 px-6 text-gray-600">{careerData?.modalidad_display || 'Pendiente'}</td>
                   </tr>
                   <tr className="border-b border-gray-200">
                     <td className="py-4 px-6 font-bold text-gray-800 bg-gray-50">Clases:</td>
                     <td className="py-4 px-6 text-gray-600">{careerData?.clases || 'Pendiente'}</td>
                   </tr>
                   <tr>
                     <td className="py-4 px-6 font-bold text-gray-800 bg-gray-50">Horario:</td>
                     <td className="py-4 px-6 text-gray-600">{careerData?.horario || 'Pendiente'}</td>
                   </tr>
                 </tbody>
               </table>
             </div>
          </div>
        );
      case 'perfil': 
        return (
          <div className="animate-fade-in-up w-full">
            <div className="text-base text-gray-600 leading-relaxed font-light text-justify w-full">
              {careerData?.perfil_profesional ? (
                <div dangerouslySetInnerHTML={{ __html: careerData.perfil_profesional }} />
              ) : (
                <p className="text-gray-500 italic">No hay información del perfil profesional disponible.</p>
              )}
            </div>
          </div>
        );
      case 'malla': 
        return (
          <div className="animate-fade-in-up flex justify-center w-full">
            {careerData?.malla_curricular_url ? (
               <img src={careerData.malla_curricular_url} alt="Malla Curricular" className="rounded-xl shadow-lg border border-gray-200 w-full h-auto object-contain" />
            ) : (
               <div className="p-10 text-center text-gray-500 bg-gray-50 rounded-xl w-full border border-dashed border-gray-300">
                 La malla curricular está en proceso de actualización.
               </div>
            )}
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-20 font-sans relative">
      
      {showToast && (
        <div className="fixed top-24 left-0 w-full flex justify-center z-[100] pointer-events-none">
          <div className="animate-fade-in-up flex items-center px-6 py-4 rounded-xl shadow-2xl bg-green-600 text-white border-2 border-green-400 pointer-events-auto max-w-[90%] md:max-w-2xl">
            <CheckCircle className="mr-3 flex-shrink-0" size={24} />
            <span className="font-bold text-sm tracking-wide">¡Gracias por interesarte en nuestra carrera! Nos pondremos en contacto contigo pronto.</span>
          </div>
        </div>
      )}

      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <button 
            onClick={onBack} 
            className="flex items-center text-gray-500 hover:text-[var(--color-primary)] transition font-bold text-sm"
          >
            <ArrowLeft size={18} className="mr-2" /> Volver a Oferta Académica
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-10 max-w-7xl">
        <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-3 leading-tight tracking-tight">
            {careerData?.titulo || career?.title || 'Cargando programa...'}
            </h1>
            <div className="h-1.5 w-24 rounded-full" style={{backgroundColor: 'var(--color-secondary)'}}></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-4 space-y-8 order-1 lg:order-1">
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden relative group">
                <div className="absolute left-0 top-0 bottom-0 w-2" style={{backgroundColor: 'var(--color-accent)'}}></div>
                
                <div className="p-8">
                    <div className="border-b border-gray-100 pb-4 mb-6">
                        <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-gray-400">
                            Director de la Carrera
                        </h4>
                    </div>

                    <div className="flex flex-col items-center text-center">
                        {/* FOTO COORDINADOR ACTUALIZADA */}
                        <div className="w-28 h-28 mb-5 relative group/avatar cursor-pointer">
                             {/* Aro giratorio que aparece solo al pasar el mouse */}
                             <div className="absolute -inset-1.5 rounded-full border-[3px] border-dashed opacity-0 group-hover/avatar:opacity-100 group-hover/avatar:animate-[spin_3s_linear_infinite] transition-opacity duration-300" style={{borderColor: 'var(--color-primary)'}}></div>
                             
                             {/* Imagen del coordinador o avatar con iniciales si no hay foto */}
                             <img 
                                src={careerData?.coordinador_info?.foto_url || `https://ui-avatars.com/api/?name=${careerData?.coordinador_info?.nombre || 'C'}+${careerData?.coordinador_info?.apellido || 'A'}&background=random&color=fff&size=128`} 
                                alt="Coordinador" 
                                className="w-full h-full object-cover rounded-full shadow-md relative z-10" 
                             />
                        </div>
                        
                        <h4 className="font-black text-gray-900 text-lg leading-tight mb-2">
                            {careerData?.coordinador_info ? `${careerData.coordinador_info.nombre} ${careerData.coordinador_info.apellido}` : fallbackDetails.coordinator.name}
                        </h4>
                        <p className="text-sm font-bold mb-1" style={{color: 'var(--color-primary)'}}>
                            {careerData?.coordinador_info?.cargo ? formatCargo(careerData.coordinador_info.cargo) : fallbackDetails.coordinator.title}
                        </p>
                        <p className="text-xs text-gray-500 max-w-[200px] leading-relaxed break-all">
                            {careerData?.coordinador_info?.email || fallbackDetails.coordinator.subtitle}
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex justify-center items-center py-4">
                <div className="relative w-72 h-72 bg-gray-50 rounded-full flex items-center justify-center shadow-inner overflow-hidden border-4 border-white shadow-xl group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {careerData?.imagen_url ? (
                     <img 
                        src={careerData.imagen_url} 
                        alt="Carrera" 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                     />
                  ) : (
                     <span className="text-[120px] filter drop-shadow-2xl transform hover:-translate-y-2 transition-transform duration-500 cursor-pointer">
                       🎓
                     </span> 
                  )}
                </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-8 order-2 lg:order-2">
            
            <InfoAndCostCard data={careerData} fallbackCosts={fallbackDetails.costs} />

            <div className="bg-white rounded-xl shadow-lg border-t border-gray-100 overflow-hidden min-h-[600px] flex flex-col">
               <div className="flex border-b border-gray-200 bg-white overflow-x-auto custom-scrollbar flex-shrink-0">
                 {[
                   { id: 'presentacion', label: 'Presentación' },
                   { id: 'modalidad', label: 'Modalidad y duración' },
                   { id: 'perfil', label: 'Perfil Profesional' },
                   { id: 'malla', label: 'Malla curricular' }
                 ].map((tab) => (
                   <button
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id)}
                     className={`flex-1 min-w-[150px] py-5 px-4 text-sm font-bold transition-all relative outline-none whitespace-nowrap`}
                     style={{ color: activeTab === tab.id ? 'var(--color-secondary)' : '#6B7280' }}
                   >
                     {tab.label}
                     {activeTab === tab.id && (
                        <span className="absolute bottom-0 left-0 w-full h-1" style={{backgroundColor: 'var(--color-secondary)'}}></span>
                     )}
                   </button>
                 ))}
               </div>

               <div className="p-6 md:p-8 flex-grow">
                 {renderTabContent()}
               </div>
            </div>
          </div>

        </div>

        <div className="mt-16 bg-white rounded-xl shadow p-6 border-t-4 border-gray-300 max-w-4xl mx-auto mb-10">
            <h2 className="text-lg md:text-xl font-black text-gray-700 mb-4 uppercase text-center">
              Interés y Tráfico de la Carrera
            </h2>
            
            <div className="w-full h-2 bg-gray-200 rounded-full mb-6 relative overflow-hidden max-w-xl mx-auto">
              <div 
                className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000" 
                style={{ 
                    width: `${Math.min(100, (fallbackDetails.stats.today / fallbackDetails.stats.total) * 100 * 5)}%`,
                    backgroundColor: 'var(--color-primary)' 
                }} 
              ></div>
            </div>

            <div className="flex justify-center gap-16 text-gray-700 font-bold text-base">
              <div className='flex items-center'>Total de visitas: <span className="text-xl ml-2" style={{color: 'var(--color-primary)'}}>{fallbackDetails.stats.total}</span></div>
              <div className='flex items-center'>Visitas de hoy: <span className="text-xl ml-2 text-red-500">{fallbackDetails.stats.today}</span></div>
            </div>
        </div>

      </div>
    </div>
  );
};