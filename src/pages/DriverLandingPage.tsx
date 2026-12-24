import React from 'react';
import {
  Car,
  ShieldCheck,
  FileCheck,
  Headphones,
  Clock,
  Wallet,
  Send,
  Phone,
  ClipboardCheck,
  KeyRound,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface DriverLandingPageProps {
  onNavigate: (path: string) => void;
}

const BENEFITS = [
  {
    title: 'Autos listos para plataformas',
    description: 'Unidades en excelente estado mecánico y estético para trabajar desde el primer día.',
    icon: Car,
  },
  {
    title: 'Seguro y respaldo incluidos',
    description: 'Cobertura durante tu renta y asistencia directa en caso de cualquier incidente en ruta.',
    icon: ShieldCheck,
  },
  {
    title: 'Contrato digital transparente',
    description: 'Condiciones claras desde el inicio, sin letras chiquitas ni cobros sorpresa.',
    icon: FileCheck,
  },
  {
    title: 'Tarifas semanales claras',
    description: 'Planes flexibles diseñados para que maximices tus ganancias en plataformas de transporte.',
    icon: Wallet,
  },
  {
    title: 'Entrega rápida sin filas',
    description: 'Recoge tu vehículo en Plaza 450 o punto oficial con revisión fotográfica en minutos.',
    icon: Clock,
  },
  {
    title: 'Atención directa GALSA',
    description: 'Soporte cercano por WhatsApp y en sucursal para acompañarte en todo momento.',
    icon: Headphones,
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Envía tu solicitud',
    description: 'Completa tus datos de contacto y ciudad de residencia en menos de un minuto.',
    icon: Send,
  },
  {
    number: '02',
    title: 'Revisión de documentos',
    description: 'Nuestro equipo te contacta para validar tu licencia vigente, INE y comprobante.',
    icon: Phone,
  },
  {
    number: '03',
    title: 'Elige tu plan de renta',
    description: 'Seleccionamos juntos el vehículo y esquema que mejor se adapte a tu ritmo.',
    icon: ClipboardCheck,
  },
  {
    number: '04',
    title: 'Firma tu contrato digital',
    description: 'Firma electrónicamente desde tu celular con total certeza jurídica.',
    icon: FileCheck,
  },
  {
    number: '05',
    title: 'Recibe tu unidad',
    description: 'Acude al punto de entrega oficial, realiza la inspección y recibe tus llaves.',
    icon: KeyRound,
  },
  {
    number: '06',
    title: 'Comienza a generar',
    description: 'Conéctate a tus plataformas favoritas y empieza a trabajar de inmediato.',
    icon: CheckCircle2,
  },
];

export const DriverLandingPage: React.FC<DriverLandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="py-12 md:py-16 bg-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-[28px] bg-[#EEF4FF] p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-left space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-cta text-xs font-heading font-semibold">
                <Car className="w-3.5 h-3.5" />
                Maneja con GALSA
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-heading font-extrabold text-slate-900 leading-[1.12] tracking-tight">
                Renta un auto de GALSA y genera ingresos manejando
              </h1>

              <p className="text-sm sm:text-base font-sans text-slate-600 leading-relaxed max-w-xl">
                Trabaja en plataformas de transporte con unidades verificadas, seguro incluido y contrato digital transparente. Envía tu solicitud y te contactamos para darte de alta.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/quiero-ser-chofer')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cta hover:bg-cta-600 text-white text-sm font-heading font-semibold transition-all active:scale-95 cursor-pointer"
                >
                  <span>Quiero ser chofer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/catalogo')}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-sm font-heading font-semibold border border-slate-200 transition-colors cursor-pointer"
                >
                  Ver catálogo
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <img
                src="/gls/images/supabase/nocode-1793770120055-0-3434.webp"
                alt="Maneja con GALSA Rent"
                className="w-64 sm:w-80 h-auto object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl text-left mb-8">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 tracking-tight">
              Ventajas de manejar con GALSA
            </h2>
            <p className="mt-2 text-sm sm:text-base font-sans text-slate-600">
              Todo lo que necesitas para trabajar con tranquilidad desde el primer día.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 text-left space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-cta flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-heading font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="py-10 md:py-14 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl text-left mb-8">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 tracking-tight">
              ¿Cómo funciona?
            </h2>
            <p className="mt-2 text-sm sm:text-base font-sans text-slate-600">
              Un proceso ágil de 6 pasos para que recibas tu unidad sin complicaciones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-2xl bg-white border border-slate-200 p-6 text-left space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-heading font-bold text-slate-400">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-base font-heading font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-[28px] bg-[#EEF4FF] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="text-left space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 tracking-tight">
                ¿Listo para manejar con GALSA?
              </h2>
              <p className="text-sm sm:text-base font-sans text-slate-600">
                Envíanos tus datos y nuestro equipo se pondrá en contacto contigo para revisar tu perfil y plan de renta.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/quiero-ser-chofer')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-cta hover:bg-cta-600 text-white text-sm font-heading font-semibold transition-all active:scale-95 cursor-pointer shrink-0"
            >
              <span>Enviar mi solicitud</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
