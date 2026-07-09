import React from 'react';
import { AlertCircle } from 'lucide-react';

export const EmergencyModal = ({ config, onClose }) => {
    // Solo se renderiza si está activo
    if (!config.isActive) return null;

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-red-900/80 backdrop-blur-sm p-4 animate-fade-in-up">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative border-t-8 border-red-600">
                <div className="p-6">
                    <div className="flex items-center mb-4">
                        <AlertCircle size={32} className="text-red-600 mr-3 flex-shrink-0" />
                        <h3 className="text-xl font-bold text-red-600">{config.title || "Aviso Urgente"}</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed text-sm mb-6">{config.message || "No hay mensaje detallado."}</p>
                    <button onClick={onClose} className="w-full py-3 rounded-lg font-bold text-white shadow-lg mt-2 bg-red-600 hover:bg-red-700 transition">
                        Entendido
                    </button>
                </div>
            </div>
        </div>
    );
};