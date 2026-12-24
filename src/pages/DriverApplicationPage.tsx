import React, { useState } from 'react';
import { ArrowLeft, Car, Send, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';

interface DriverApplicationPageProps {
  onNavigate: (path: string) => void;
}

export const DriverApplicationPage: React.FC<DriverApplicationPageProps> = ({ onNavigate }) => {
  const [phone, setPhone] = useState('2281381278');
  const [city, setCity] = useState('Durango');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-[82vh] bg-white py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-[560px] mx-auto space-y-5">
        {/* Encabezado con botón regresar */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/catalogo')}
            aria-label="Volver"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-xl sm:text-2xl font-heading font-extrabold text-slate-900 tracking-tight">
            Quiero ser chofer
          </h1>
        </div>

        {!submitted ? (
          <>
            {/* Banner informativo: Maneja con GALSA */}
            <div className="rounded-2xl bg-[#EEF4FF] p-5 text-left">
              <div className="flex items-center gap-2 text-slate-900 font-heading font-bold text-sm sm:text-base">
                <Car className="w-4 h-4 text-cta shrink-0" />
                <h2>Maneja con GALSA</h2>
              </div>
              <p className="mt-2 text-xs sm:text-sm font-sans text-slate-600 leading-relaxed">
                Renta un auto de GALSA para trabajar en plataformas de transporte. Envíanos tus datos: GALSA revisa tu solicitud y te contacta para darte de alta.
              </p>
            </div>

            {/* Cómo funciona */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 text-left space-y-4">
              <h2 className="text-sm sm:text-base font-heading font-bold text-slate-900">
                Cómo funciona
              </h2>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <Send className="w-4 h-4" />
                  </div>
                  <p className="text-xs sm:text-sm font-sans text-slate-600 pt-1.5 leading-relaxed">
                    Envías tus datos desde aquí.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <p className="text-xs sm:text-sm font-sans text-slate-600 pt-1 leading-relaxed">
                    GALSA te contacta para revisar tus documentos y el plan de renta.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <p className="text-xs sm:text-sm font-sans text-slate-600 pt-1 leading-relaxed">
                    Si te aprueban, te llega un correo con tu acceso de chofer.
                  </p>
                </div>
              </div>
            </div>

            {/* Formulario: Tus datos */}
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 text-left space-y-4"
            >
              <div>
                <h2 className="text-sm sm:text-base font-heading font-bold text-slate-900">
                  Tus datos
                </h2>
                <p className="mt-1 text-xs font-sans text-slate-500 leading-relaxed">
                  Te contactaremos como <span className="font-semibold text-slate-700">Damián San</span> (contact@carlosdamian.com).
                </p>
              </div>

              {/* Celular */}
              <div className="space-y-1.5">
                <label className="block text-xs font-heading font-semibold text-slate-800">
                  Celular
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10 dígitos"
                    className="w-full px-4 py-3 pr-11 rounded-[10px] border border-slate-300 bg-white hover:border-slate-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none text-sm font-heading text-slate-900 placeholder-slate-400 transition-colors"
                  />
                  <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Ciudad de residencia */}
              <div className="space-y-1.5">
                <label className="block text-xs font-heading font-semibold text-slate-800">
                  Ciudad de residencia
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ej. Durango"
                    className="w-full px-4 py-3 pr-11 rounded-[10px] border border-slate-300 bg-white hover:border-slate-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none text-sm font-heading text-slate-900 placeholder-slate-400 transition-colors"
                  />
                  <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Comentario (opcional) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-heading font-semibold text-slate-800">
                  Comentario (opcional)
                </label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Por ejemplo, en qué plataformas trabajas o desde cuándo manejas"
                  className="w-full px-4 py-3 rounded-[10px] border border-slate-300 bg-white hover:border-slate-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none text-sm font-sans text-slate-900 placeholder-slate-400 transition-colors resize-none"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-[10px] bg-cta hover:bg-cta-600 active:scale-[0.99] text-white text-sm font-heading font-semibold transition-all cursor-pointer"
                >
                  Enviar solicitud
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" strokeWidth={1.8} />
            </div>
            <h2 className="text-xl font-heading font-extrabold text-slate-900">
              ¡Solicitud enviada!
            </h2>
            <p className="text-xs sm:text-sm font-sans text-slate-600 max-w-sm mx-auto leading-relaxed">
              Recibimos tus datos (<span className="font-semibold text-slate-800">{phone}</span> · <span className="font-semibold text-slate-800">{city}</span>). Nuestro equipo revisará tu solicitud y te contactará pronto.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('/catalogo')}
                className="flex-1 py-3 px-5 rounded-[10px] bg-cta hover:bg-cta-600 text-white text-sm font-heading font-semibold transition-colors cursor-pointer"
              >
                Explorar catálogo
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="flex-1 py-3 px-5 rounded-[10px] border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-heading font-semibold transition-colors cursor-pointer"
              >
                Editar solicitud
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
