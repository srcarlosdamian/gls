import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Car,
  Check,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { CustomDropdown } from '../components/CustomDropdown';
import { HOST_CITY_OPTIONS } from '../data/dropdownOptions';

interface DriverApplicationPageProps {
  onNavigate: (path: string) => void;
}

export const DriverApplicationPage: React.FC<DriverApplicationPageProps> = ({ onNavigate }) => {
  const [phone, setPhone] = useState('2281381278');
  const [city, setCity] = useState('Durango');
  const [comment, setComment] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const folioCode = useMemo(
    () => `CHF-${Math.floor(100000 + Math.random() * 900000)}`,
    []
  );

  const handleBack = () => {
    onNavigate('/choferes');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isSubmitted) {
    return (
      <div className="w-full py-8 md:py-12 bg-white min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-left space-y-6">
          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-heading font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Editar mi solicitud</span>
          </button>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
              ¡Solicitud enviada!
            </h1>
            <p className="text-sm sm:text-base font-sans text-slate-600 leading-relaxed">
              Recibimos tus datos para manejar con GALSA. Revisaremos tu solicitud y te contactaremos pronto a{' '}
              <span className="font-semibold text-slate-900">contact@carlosdamian.com</span>.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cta-50 text-cta text-xs font-heading font-semibold">
                Folio: {folioCode}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-heading font-semibold">
                En revisión · 24-48 hrs
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
            <div className="p-5 sm:p-6 space-y-3">
              <h2 className="text-xs font-heading font-bold uppercase tracking-wider text-slate-500">
                Resumen de tu solicitud
              </h2>
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-sans text-slate-500">Solicitante</span>
                  <span className="font-heading font-semibold text-slate-900 text-right">
                    Damián San
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-sans text-slate-500">Correo</span>
                  <span className="font-heading font-semibold text-slate-900 text-right">
                    contact@carlosdamian.com
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-sans text-slate-500">Celular</span>
                  <span className="font-heading font-semibold text-slate-900 text-right">
                    {phone.trim() || '2281381278'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-sans text-slate-500">Ciudad de residencia</span>
                  <span className="font-heading font-semibold text-slate-900 text-right">
                    {city || 'Durango'}
                  </span>
                </div>
                {comment.trim() && (
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-sans text-slate-500 shrink-0">Comentario</span>
                    <span className="font-sans text-slate-700 text-right">
                      {comment.trim()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-3">
              <h2 className="text-xs font-heading font-bold uppercase tracking-wider text-slate-500">
                ¿Qué sigue?
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm font-sans text-slate-600">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-cta shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>GALSA te contacta para revisar tus documentos y el plan de renta.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-cta shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>Si te aprueban, te llega un correo con tu acceso de chofer.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('/catalogo')}
              className="px-6 py-3 rounded-xl bg-cta hover:bg-cta-600 text-white font-heading font-semibold text-sm transition-colors cursor-pointer"
            >
              Explorar catálogo
            </button>
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-heading font-semibold text-sm transition-colors cursor-pointer"
            >
              Volver a Conduce
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-8 md:py-12 bg-white min-h-screen">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Barra superior de navegación */}
        <div className="mb-8 flex items-center justify-between text-left">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver</span>
          </button>

          <span className="text-xs font-heading font-medium text-slate-400">
            Registro de choferes · 1 min
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* COLUMNA IZQUIERDA: FORMULARIO LINEAL ESTILO REGISTRO DE ANFITRIONES */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
                Quiero ser chofer
              </h1>
              <p className="text-sm font-sans text-slate-500 max-w-2xl leading-relaxed">
                Renta un auto de GALSA para trabajar en plataformas de transporte. Envíanos tus datos: GALSA revisa tu solicitud y te contacta para darte de alta.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className="space-y-4"
            >
              {/* CONTENEDOR LINEAL 1: Tus datos */}
              <div className="relative z-20 rounded-2xl border border-slate-200 bg-white overflow-visible">
                <div className="flex items-center gap-3.5 px-5 py-4 sm:px-6 sm:py-5 border-b border-slate-100">
                  <div className="w-7 h-7 rounded-full bg-cta-50 text-cta font-heading font-bold text-xs flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                      Tus datos
                    </h2>
                    <p className="text-xs sm:text-sm font-sans text-slate-500 mt-0.5">
                      Te contactaremos como <span className="font-semibold text-slate-700">Damián San</span> (contact@carlosdamian.com)
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-heading font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Celular
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10 dígitos"
                          className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-cta focus:ring-1 focus:ring-cta bg-white text-slate-900 font-sans text-sm outline-none transition-colors placeholder:text-slate-400"
                        />
                        <Phone className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-heading font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Ciudad de residencia
                      </label>
                      <CustomDropdown
                        options={HOST_CITY_OPTIONS}
                        value={city}
                        onChange={setCity}
                        placeholder="Selecciona tu ciudad"
                        triggerIcon={MapPin}
                        menuWidthClass="w-full min-w-[260px]"
                        buttonClassName="border-slate-200 hover:border-slate-300 font-sans font-normal"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-heading font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Comentario (opcional)
                    </label>
                    <textarea
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Por ejemplo, en qué plataformas trabajas o desde cuándo manejas"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-cta focus:ring-1 focus:ring-cta bg-white text-slate-900 font-sans text-sm outline-none transition-colors placeholder:text-slate-400 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* CONTENEDOR LINEAL 2: Cómo funciona y envío */}
              <div className="relative z-10 rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center gap-3.5 px-5 py-4 sm:px-6 sm:py-5 border-b border-slate-100">
                  <div className="w-7 h-7 rounded-full bg-cta-50 text-cta font-heading font-bold text-xs flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                      Cómo funciona y envío
                    </h2>
                    <p className="text-xs sm:text-sm font-sans text-slate-500 mt-0.5">
                      Pasos siguientes después de enviar tu solicitud
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-5">
                  <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
                    <div className="p-4 flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                        <Send className="w-4 h-4" strokeWidth={1.8} />
                      </div>
                      <p className="text-xs sm:text-sm font-sans text-slate-600 leading-relaxed">
                        Envías tus datos desde aquí.
                      </p>
                    </div>
                    <div className="p-4 flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" strokeWidth={1.8} />
                      </div>
                      <p className="text-xs sm:text-sm font-sans text-slate-600 leading-relaxed">
                        GALSA te contacta para revisar tus documentos y el plan de renta.
                      </p>
                    </div>
                    <div className="p-4 flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" strokeWidth={1.8} />
                      </div>
                      <p className="text-xs sm:text-sm font-sans text-slate-600 leading-relaxed">
                        Si te aprueban, te llega un correo con tu acceso de chofer.
                      </p>
                    </div>
                  </div>

                  {/* Aceptación de términos */}
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="w-4 h-4 mt-0.5 rounded border-slate-300 text-cta focus:ring-cta accent-cta cursor-pointer shrink-0"
                    />
                    <span className="text-xs sm:text-sm font-sans text-slate-600 leading-relaxed">
                      Acepto los{' '}
                      <a
                        href="/terminos"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onNavigate('/terminos');
                        }}
                        className="underline font-semibold text-slate-900 hover:text-cta transition-colors"
                      >
                        términos
                      </a>{' '}
                      del programa de choferes y el{' '}
                      <a
                        href="/privacidad"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onNavigate('/privacidad');
                        }}
                        className="underline font-semibold text-slate-900 hover:text-cta transition-colors"
                      >
                        aviso de privacidad
                      </a>
                      .
                    </span>
                  </label>

                  {/* CTA Enviar solicitud */}
                  <div className="pt-1 space-y-2 flex flex-col items-start">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-cta hover:bg-cta-600 text-white font-heading font-semibold text-sm transition-colors active:scale-[0.98] cursor-pointer"
                    >
                      <span>Enviar solicitud</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-xs font-sans text-slate-500">
                      El registro toma menos de 1 minuto.
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* COLUMNA DERECHA: RESUMEN LATERAL STICKY */}
          <div className="lg:col-span-5 w-full">
            <div className="sticky top-24 bg-white rounded-[24px] border border-slate-200/90 p-6 sm:p-7 space-y-5 text-left">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                <div className="w-14 h-14 rounded-xl bg-cta-50 text-cta flex items-center justify-center shrink-0">
                  <Car className="w-6 h-6" strokeWidth={1.8} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading font-bold text-slate-900 text-base leading-snug">
                    Maneja con GALSA
                  </h3>
                  <div className="flex items-center gap-2 flex-wrap mt-1">
                    <span className="text-xs font-sans text-slate-500">
                      Programa de Choferes
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold text-cta bg-cta-50">
                      Revisión 24-48 hrs
                    </span>
                  </div>
                </div>
              </div>

              {/* Resumen en vivo */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-heading font-bold uppercase tracking-wider text-slate-800">
                    Resumen de tu solicitud
                  </span>
                  <span className="text-xs font-heading font-semibold text-cta">
                    En vivo
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 font-sans">Solicitante</span>
                  <span className="font-heading font-semibold text-slate-900 text-right">
                    Damián San
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 font-sans">Correo</span>
                  <span className="font-heading font-semibold text-slate-900 text-right truncate max-w-[200px]">
                    contact@carlosdamian.com
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 font-sans">Celular</span>
                  <span
                    className={`font-heading font-semibold text-right ${
                      phone.trim() ? 'text-slate-900' : 'text-slate-400 font-normal'
                    }`}
                  >
                    {phone.trim() || 'Por completar'}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 font-sans">Ciudad</span>
                  <span
                    className={`font-heading font-semibold text-right ${
                      city ? 'text-slate-900' : 'text-slate-400 font-normal'
                    }`}
                  >
                    {city || 'Por completar'}
                  </span>
                </div>
              </div>

              {/* Condiciones del programa */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 space-y-2.5 text-xs sm:text-sm">
                <div className="pb-2 border-b border-slate-100">
                  <span className="text-xs font-heading font-bold uppercase tracking-wider text-slate-800">
                    Condiciones del programa
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-slate-500 font-sans">
                    <Check className="w-3.5 h-3.5 text-cta shrink-0" strokeWidth={2.5} />
                    <span>Seguro durante la renta</span>
                  </span>
                  <span className="font-heading font-semibold text-slate-900 text-right">
                    Incluido
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-slate-500 font-sans">
                    <Check className="w-3.5 h-3.5 text-cta shrink-0" strokeWidth={2.5} />
                    <span>Ganancias en plataformas</span>
                  </span>
                  <span className="font-heading font-semibold text-slate-900 text-right">
                    100% para ti
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-slate-500 font-sans">
                    <Check className="w-3.5 h-3.5 text-cta shrink-0" strokeWidth={2.5} />
                    <span>Tiempo de validación</span>
                  </span>
                  <span className="font-heading font-semibold text-slate-900 text-right">
                    24 a 48 horas
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 pt-1 text-xs font-sans text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Registro protegido por GALSA · Sin costo de alta</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
