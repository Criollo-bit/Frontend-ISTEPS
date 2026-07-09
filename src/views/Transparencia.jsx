import React, { useState, useEffect } from 'react';
import { 
  FileText, Download, ChevronLeft, Building2, Banknote, 
  FileBarChart, CalendarCheck, Pencil, Trash2, Plus, 
  X, Save, Upload, Eye 
} from 'lucide-react';
import { transparenciaService } from '../services/transparencia.service';

export const Transparencia = ({ userRole }) => {
  const [documents, setDocuments] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [introData, setIntroData] = useState({
    title: "“La educación, herramienta para mejorar las condiciones de vida”",
    desc: `El eje diferenciador de nuestro instituto es una educación emancipadora y de calidad centrada en las personas, basada en relaciones de solidaridad, cooperación y reciprocidad, poniendo como centro al ser humano, en este sentido somos transparentes con las acciones y gestiones que realizamos en pro de nuestra comunidad.`
  });

  const CATEGORIES = {
    "normativa institucional": { title: "Normativa Institucional", icon: Building2 },
    "información económica": { title: "Información Económica", icon: Banknote },
    "rendición de cuentas": { title: "Rendición de Cuentas", icon: FileBarChart },
    "planificación institucional": { title: "Planificación Institucional", icon: CalendarCheck },
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const data = await transparenciaService.getDocuments();
      
      if (Array.isArray(data)) {
        setDocuments(data);
      } else if (data && Array.isArray(data.results)) {
        setDocuments(data.results);
      } else {
        setDocuments([]);
      }
    } catch (error) {
      console.error("Error cargando transparencia:", error);
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  };

  const getGroupedData = (categoryKey) => {
    if (!Array.isArray(documents)) return {};

    const filtered = documents.filter(doc => doc && doc.categoria === categoryKey);
    const groups = {};

    filtered.forEach(doc => {
      let subName = doc.subcategoria_display || doc.subcategoria || "Documentos Generales";
      
      if (doc.subcategoria === "planificacion_operativa") {
        const year = doc.fecha_documento ? new Date(doc.fecha_documento).getFullYear() : 'S/N';
        subName = `Planificación Operativa ${year}`;
      }

      if (!groups[subName]) groups[subName] = [];
      groups[subName].push(doc);
    });

    return groups;
  };

  // Función para abrir el PDF en una pestaña nueva (Evita el bloqueo de localhost)
  const handleViewPdf = (url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const DocumentCard = ({ doc }) => (
    <div className="bg-white border border-gray-200/50 rounded-lg p-5 mb-4 flex flex-col md:flex-row items-center justify-between shadow-sm hover:shadow-md transition-all duration-300 group relative">
      <div className="flex items-center w-full md:w-auto mb-4 md:mb-0">
         <div className="mr-5 relative">
            <div className="absolute inset-0 bg-[#3d5a32]/10 rounded-lg transform rotate-6 scale-90"></div>
            <div className="relative bg-white border border-[#3d5a32]/20 p-3 rounded-lg shadow-sm">
              <FileText size={32} className="text-[#3d5a32]" strokeWidth={1.5} />
              <span className="absolute bottom-1 right-1 text-[8px] font-bold text-white bg-[#3d5a32] px-1 rounded">PDF</span>
            </div>
         </div>
         <div>
            <h4 className="font-bold text-sm md:text-base mb-1 transition-colors text-[#002B5B] group-hover:text-[#3d5a32]">
                {doc.titulo}
            </h4>
            <div className="flex items-center text-xs text-gray-400 space-x-3">
               <span className="flex items-center"><span className="w-1.5 h-1.5 bg-[#3d5a32] rounded-full mr-1.5 opacity-60"></span>{doc.tamano_legible || 'N/A'}</span>
               <span className="hidden md:inline text-gray-300">|</span>
               <span className="flex items-center">{doc.fecha_documento}</span>
            </div>
         </div>
      </div>
      
      <div className="flex gap-2 w-full md:w-auto">
        <button 
          onClick={() => handleViewPdf(doc.archivo_url || doc.archivo)}
          className="flex-1 md:flex-none bg-gray-100 text-[#002B5B] text-xs font-bold py-2.5 px-6 rounded hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
        >
          Visualizar <Eye size={14} />
        </button>
        <a 
          href={doc.archivo_url || doc.archivo} 
          download 
          className="flex-1 md:flex-none text-white text-xs font-bold py-2.5 px-6 rounded transition-all uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 active:scale-95" 
          style={{ backgroundColor: '#3d5a32' }}
        >
            Descargar <Download size={14} />
        </a>
      </div>
    </div>
  );

  const CategoryButton = ({ id, icon: Icon, label }) => (
    <button onClick={() => setSelectedCategory(id)} className="flex flex-col items-center group w-full max-w-[200px] mx-auto">
      <div className="w-24 h-24 rounded-full flex items-center justify-center mb-4 shadow-lg transition-all duration-300 group-hover:scale-110 shadow-black/10" style={{ backgroundColor: '#3d5a32' }}>
        <Icon size={40} className="text-white" />
      </div>
      <span className="font-bold text-sm text-center transition-colors uppercase leading-tight text-[#002B5B] group-hover:text-[#3d5a32]">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#fcfcfc] pb-20 animate-fade-in-up font-sans relative">
      
      {/* HEADER */}
      <div className="container mx-auto px-4 pt-12 pb-6">
        <div className="flex items-center border-l-4 pl-4 mb-4" style={{ borderColor: '#3d5a32' }}>
          <h1 className="text-3xl font-bold text-[#002B5B]">Transparencia</h1>
        </div>
        <p className="text-xs text-gray-400 mb-10">Home &gt; Transparencia</p>

        {!selectedCategory && (
          <div className="text-center max-w-4xl mx-auto mb-16 relative group">
            <h2 className="text-xl md:text-2xl font-bold mb-6 text-[#3d5a32]">{introData.title}</h2>
            <p className="text-gray-500 text-sm leading-relaxed text-justify md:text-center">{introData.desc}</p>
            <div className="w-full h-px bg-gray-200 mt-10"></div>
          </div>
        )}
      </div>

      <div className="container mx-auto px-4 max-w-5xl">
        {!selectedCategory ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-8 justify-items-center">
            <CategoryButton id="normativa institucional" icon={Building2} label={CATEGORIES["normativa institucional"].title} />
            <CategoryButton id="información económica" icon={Banknote} label={CATEGORIES["información económica"].title} />
            <CategoryButton id="rendición de cuentas" icon={FileBarChart} label={CATEGORIES["rendición de cuentas"].title} />
            <div className="md:col-span-3 flex justify-center w-full">
                <CategoryButton id="planificación institucional" icon={CalendarCheck} label={CATEGORIES["planificación institucional"].title} />
            </div>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            <button onClick={() => setSelectedCategory(null)} className="flex items-center text-gray-400 hover:text-[#002B5B] mb-8 font-bold text-sm transition-colors uppercase tracking-widest">
                <ChevronLeft size={20} className="mr-1" /> VOLVER
            </button>
            
            <div className="mb-12 flex items-center justify-between">
               <div className="flex items-center">
                  <div className="w-1.5 h-10 mr-4 rounded-full bg-[#3d5a32]"></div>
                  <h2 className="text-3xl font-black uppercase tracking-tighter text-[#002B5B]">
                    {CATEGORIES[selectedCategory].title}
                  </h2>
               </div>
            </div>

            {loading ? (
                <div className="text-center py-20 font-bold text-gray-400 animate-pulse uppercase tracking-widest">Sincronizando archivos...</div>
            ) : (
                <div className="space-y-12">
                {Object.keys(getGroupedData(selectedCategory)).length > 0 ? (
                    Object.entries(getGroupedData(selectedCategory)).map(([subLabel, docs]) => (
                        <div key={subLabel} className="animate-fade-in">
                            <h3 className="text-xs font-black text-[#3d5a32] mb-6 uppercase tracking-[0.3em] flex items-center gap-4">
                                <span className="w-12 h-[2px] bg-[#3d5a32]"></span> {subLabel}
                            </h3>
                            <div className="grid grid-cols-1 gap-1">
                                {docs.map((doc, idx) => (
                                    <DocumentCard key={doc.id || idx} doc={doc} />
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
                        No se encontraron registros en esta sección.
                    </div>
                )}
                </div>
            )}
          </div>
        )}
      </div>
      
      {!selectedCategory && <div className="container mx-auto px-4 mt-16"><div className="w-full h-px bg-gray-200"></div></div>}
    </div>
  );
};