import React, { useState } from 'react';
import {
  Check,
  ShieldCheck,
  Clock,
  Sliders,
  ArrowRight,
  UserPlus,
  Car,
  CheckCircle2,
  CalendarCheck,
  Wallet,
  Headphones,
  FileCheck,
  Send,
  KeyRound,
} from 'lucide-react';
import { StepFeatureCard } from '../components/StepFeatureCard';
import { MinimalMobileSlider } from '../components/MinimalMobileSlider';

interface DriverLandingPageProps {
  onNavigate: (path: string) => void;
}

const HERO_HIGHLIGHTS = [
  {
    icon: Car,
    title: 'Autos listos para trabajar',
    description: 'Unidades verificadas en excelente estado mecánico y estético para plataformas.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguro y respaldo incluidos',
    description: 'Cobertura durante tu renta y asistencia directa en caso de incidente.',
  },
  {
    icon: Clock,
    title: 'Alta rápida sin filas',
    description: 'Envías tus datos en línea, validamos documentos y recibes tu unidad.',
  },
];

export const DriverLandingPage: React.FC<DriverLandingPageProps> = ({ onNavigate }) => {
  const handleApply = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('/quiero-ser-chofer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Simulador interactivo de ingresos para chofer
  const [tripsPerDay, setTripsPerDay] = useState(14);
  const [daysPerWeek, setDaysPerWeek] = useState(6);
  const [avgFare, setAvgFare] = useState(95);

  const weeklyGross = tripsPerDay * daysPerWeek * avgFare;
  const weeklyRent = 3800;
  const weeklyNet = Math.max(0, weeklyGross - weeklyRent);
  const monthlyNet = weeklyNet * 4;

  const HOW_IT_WORKS_CARDS = [
    {
      img: '/gls/images/choferes/how-1-solicitud.jpg?v=298',
      title: 'Envía tu solicitud',
      description: 'Compártenos tu celular, ciudad de residencia y experiencia en plataformas desde el formulario.',
    },
    {
      img: '/gls/images/choferes/how-2-validacion.jpg?v=298',
      title: 'Validamos tus documentos',
      description: 'Nuestro equipo te contacta para revisar tu licencia vigente, INE y elegir el mejor plan semanal.',
    },
    {
      img: '/gls/images/choferes/how-3-genera.jpg?v=298',
      title: 'Recibe tu auto y genera',
      description: 'Firma tu contrato digital, recoge tu unidad en punto oficial y comienza a trabajar.',
    },
  ];

  const BENEFITS = [
    {
      title: 'Autos verificados',
      description: 'Unidades revisadas mecánicamente para trabajar sin contratiempos.',
      image: '/gls/images/choferes/benefit-1-autos.jpg?v=298',
      icon: Car,
    },
    {
      title: 'Seguro incluido',
      description: 'Cobertura activa durante tu renta para manejar con tranquilidad.',
      image: '/gls/images/choferes/benefit-2-seguro.jpg?v=298',
      icon: ShieldCheck,
    },
    {
      title: 'Contrato digital',
      description: 'Condiciones claras y validez legal mercantil sin letras chiquitas.',
      image: '/gls/images/choferes/benefit-3-contrato.jpg?v=298',
      icon: FileCheck,
    },
    {
      title: 'Tarifas claras',
      description: 'Planes semanales transparentes pensados para maximizar tu ganancia.',
      image: '/gls/images/choferes/benefit-4-tarifas.jpg?v=298',
      icon: Wallet,
    },
    {
      title: 'Entrega ágil',
      description: 'Recoge tu vehículo en sucursal oficial con inspección en minutos.',
      image: '/gls/images/choferes/benefit-5-entrega.jpg?v=298',
      icon: KeyRound,
    },
    {
      title: 'Soporte directo',
      description: 'Atención cercana por WhatsApp y en sucursal cuando la necesites.',
      image: '/gls/images/choferes/benefit-6-soporte.jpg?v=298',
      icon: Headphones,
    },
  ];

  const STEPS = [
    {
      num: 1,
      title: 'Envía tu solicitud',
      description: 'Llena tus datos básicos en la sección Quiero ser chofer.',
      image: '/gls/images/choferes/how-1-solicitud.jpg?v=298',
      icon: Send,
    },
    {
      num: 2,
      title: 'Valida tus documentos',
      description: 'Revisamos tu licencia vigente, INE y comprobante de domicilio.',
      image: '/gls/images/choferes/how-2-validacion.jpg?v=298',
      icon: ShieldCheck,
    },
    {
      num: 3,
      title: 'Elige tu plan',
      description: 'Definimos contigo la unidad y el esquema de renta semanal.',
      image: '/gls/images/choferes/benefit-4-tarifas.jpg?v=298',
      icon: Sliders,
    },
    {
      num: 4,
      title: 'Firma tu contrato',
      description: 'Firma electrónica desde tu celular en menos de 2 minutos.',
      image: '/gls/images/choferes/benefit-3-contrato.jpg?v=298',
      icon: CheckCircle2,
    },
    {
      num: 5,
      title: 'Recoge tu unidad',
      description: 'Inspección fotográfica en Plaza 450 y entrega inmediata de llaves.',
      image: '/gls/images/choferes/benefit-5-entrega.jpg?v=298',
      icon: CalendarCheck,
    },
    {
      num: 6,
      title: 'Comienza a generar',
      description: 'Conéctate a tus plataformas de transporte y genera ingresos.',
      image: '/gls/images/choferes/how-3-genera.jpg?v=298',
      icon: UserPlus,
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* SECCIÓN 1: HERO & CALCULADORA A LA DERECHA */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start lg:items-center">
            {/* LADO IZQUIERDO: Título con subrayado, Descripción y Botón CTA */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <h1 className="text-hero-mobile lg:text-hero-desktop font-heading font-extrabold text-slate-900 tracking-tight leading-[1.08]">
                Maneja con GALSA<br />
                y genera{' '}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10">ingresos</span>
                  <span className="absolute left-0 bottom-0 sm:bottom-0.5 w-full h-2 sm:h-2.5 bg-cta-200 rounded-none -z-0" />
                </span>
              </h1>

              <p className="text-base sm:text-lg font-sans text-slate-600 leading-relaxed max-w-lg">
                Renta un auto de GALSA para trabajar en plataformas de transporte. Unidades verificadas, seguro incluido y contrato digital transparente.
              </p>

              {/* Botón CTA oficial */}
              <div className="pt-2">
                <a
                  href="/quiero-ser-chofer"
                  onClick={handleApply}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-cta hover:bg-cta-600 text-white font-heading font-bold text-sm transition-all active:scale-95"
                >
                  Quiero ser chofer
                </a>
              </div>
            </div>

            {/* LADO DERECHO: SIMULADOR DE INGRESOS PARA CHOFER */}
            <div className="lg:col-span-6 w-full text-left">
              <div className="rounded-2xl bg-slate-50 divide-y divide-slate-200/80">
                {/* Bloque superior: 3 sliders */}
                <div className="p-6 sm:p-7 space-y-5">
                  <h2 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                    Calcula tus ingresos manejando
                  </h2>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="w-28 text-xs sm:text-sm font-semibold text-slate-800 shrink-0">
                        Viajes al día
                      </span>
                      <input
                        type="range"
                        min={5}
                        max={30}
                        step={1}
                        value={tripsPerDay}
                        onChange={(e) => setTripsPerDay(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-600"
                      />
                      <span className="w-24 text-right text-xs sm:text-sm font-bold text-slate-900 shrink-0 tabular-nums">
                        {tripsPerDay} viajes
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="w-28 text-xs sm:text-sm font-semibold text-slate-800 shrink-0">
                        Días / semana
                      </span>
                      <input
                        type="range"
                        min={3}
                        max={7}
                        step={1}
                        value={daysPerWeek}
                        onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-600"
                      />
                      <span className="w-24 text-right text-xs sm:text-sm font-bold text-slate-900 shrink-0 tabular-nums">
                        {daysPerWeek} días
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="w-28 text-xs sm:text-sm font-semibold text-slate-800 shrink-0">
                        Tarifa prom.
                      </span>
                      <input
                        type="range"
                        min={60}
                        max={200}
                        step={5}
                        value={avgFare}
                        onChange={(e) => setAvgFare(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-600"
                      />
                      <span className="w-24 text-right text-xs sm:text-sm font-bold text-slate-900 shrink-0 tabular-nums">
                        ${avgFare} MXN
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bloque inferior: Ingreso neto semanal y mensual estimado */}
                <div className="p-6 sm:p-7 space-y-4">
                  <span className="text-[11px] font-heading font-bold tracking-wider text-slate-500 uppercase block">
                    TU GANANCIA NETA SEMANAL ESTIMADA
                  </span>

                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight tabular-nums">
                      ${weeklyNet.toLocaleString('es-MX')}
                    </span>
                    <span className="text-xs font-heading font-bold text-slate-500 uppercase">
                      MXN / sem
                    </span>
                  </div>

                  <div className="border-t border-slate-200/80 pt-3 space-y-2 text-xs sm:text-sm font-sans text-slate-600">
                    <div className="flex justify-between items-center">
                      <span>Ingresos brutos semanales</span>
                      <span className="font-heading font-bold text-slate-900 tabular-nums">
                        ${weeklyGross.toLocaleString('es-MX')}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span>Renta semanal estimada</span>
                      <span className="font-heading font-bold text-slate-900 tabular-nums">
                        -${weeklyRent.toLocaleString('es-MX')}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-slate-200/80 pt-3">
                    <span className="text-[11px] font-heading font-bold tracking-wider text-slate-500 uppercase block mb-1">
                      PROYECCIÓN MENSUAL
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-heading font-extrabold text-slate-900 tracking-tight tabular-nums">
                        ${monthlyNet.toLocaleString('es-MX')}
                      </span>
                      <span className="text-xs font-heading font-bold text-slate-500">
                        MXN / mes
                      </span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <p className="text-[11px] font-sans text-slate-400 text-center leading-relaxed">
                      Estimación ilustrativa sujeta a demanda y horas de conexión.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BANDA DESTACADA: 3 pilares */}
      <section className="bg-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-left">
          <div className="py-10 sm:py-12 border-y border-slate-100">
            <div className="overflow-hidden -mx-4 md:mx-0 md:overflow-visible">
              <div className="animate-infinite-scroll-mobile md:grid-cols-3 md:gap-8">
                {[...HERO_HIGHLIGHTS, ...HERO_HIGHLIGHTS].map((item, idx) => {
                  const Icon = item.icon;
                  const isDuplicate = idx >= HERO_HIGHLIGHTS.length;
                  return (
                    <div
                      key={idx}
                      aria-hidden={isDuplicate ? 'true' : undefined}
                      className={`flex items-start gap-3.5 w-[280px] sm:w-[310px] shrink-0 pr-6 md:w-auto md:pr-0 ${
                        isDuplicate ? 'md:hidden' : ''
                      }`}
                    >
                      <div className="w-6 h-6 rounded-full bg-cta-100 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-3.5 h-3.5 text-cta" strokeWidth={2.2} />
                      </div>
                      <div>
                        <h3 className="text-sm font-heading font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-sans text-slate-500 mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 2: CÓMO GENERAR INGRESOS MANEJANDO EN GALSA */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-left">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
              Cómo generar ingresos manejando<br />en GALSA
            </h2>
            <p className="text-sm sm:text-base font-sans text-slate-500 mt-3">
              Tú pones tu tiempo y manejo. GALSA pone el auto, el seguro y el respaldo.
            </p>
          </div>

          <MinimalMobileSlider
            itemCount={HOW_IT_WORKS_CARDS.length}
            desktopGridClassName="md:grid md:grid-cols-3 md:gap-8"
            ariaLabel="Cómo generar ingresos manejando en GALSA"
          >
            {HOW_IT_WORKS_CARDS.map((card, idx) => (
              <div key={idx} className="space-y-4">
                <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-100">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-slate-500 mt-1.5 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </MinimalMobileSlider>

          {/* Sub-sección: Banner de transparencia + 2 tarjetas */}
          <div className="mt-20 sm:mt-28 space-y-6">
            <div className="relative rounded-[24px] bg-cta-50 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                <div className="md:col-span-7 p-6 sm:p-10 space-y-2.5 text-left">
                  <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-heading font-extrabold text-ink-900 tracking-tight leading-[1.15]">
                    Planes semanales claros y<br className="hidden sm:inline" /> unidades listas para ruta
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-ink-600 leading-relaxed">
                    Trabaja con tranquilidad, seguro incluido y respaldo directo de GALSA.
                  </p>
                </div>
                <div className="hidden md:col-span-5 md:h-56 md:flex items-end justify-end overflow-hidden">
                  <img
                    src="/gls/images/choferes/cta-chofer-banner.jpg?v=299"
                    alt="Maneja con GALSA Rent"
                    className="w-full h-full object-contain object-right-bottom brightness-[1.14] contrast-[1.06] mix-blend-multiply [mask-image:linear-gradient(to_right,transparent_0%,black_22%)]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Tarjeta 1: Plan semanal */}
              <div className="rounded-2xl border border-edge bg-surface p-6 sm:p-8 flex flex-col justify-between text-left">
                <div>
                  <h4 className="text-base sm:text-lg font-heading font-bold text-ink-900">
                    Esquema de renta para choferes
                  </h4>
                  <p className="text-xs sm:text-sm font-sans text-ink-500 mt-1">
                    Condiciones claras desde el primer día, sin letras chiquitas.
                  </p>
                </div>

                <div className="mt-6 divide-y divide-edge-light border-t border-edge-light">
                  <div className="py-4 flex items-center justify-between gap-4">
                    <span className="text-xs sm:text-sm font-sans text-ink-700">
                      Seguro y asistencia durante tu renta
                    </span>
                    <span className="text-lg sm:text-xl font-heading font-extrabold text-ink-900">
                      Incluido
                    </span>
                  </div>
                  <div className="pt-4 flex items-center justify-between gap-4">
                    <span className="text-xs sm:text-sm font-sans text-ink-700">
                      Tus ganancias en plataformas
                    </span>
                    <span className="text-lg sm:text-xl font-heading font-extrabold text-ink-900 tabular-nums">
                      100% para ti
                    </span>
                  </div>
                </div>
              </div>

              {/* Tarjeta 2: Requisitos para ser chofer */}
              <div className="rounded-2xl border border-edge bg-surface p-6 sm:p-8 text-left space-y-5">
                <div>
                  <h4 className="text-base sm:text-lg font-heading font-bold text-ink-900">
                    Requisitos para ser chofer
                  </h4>
                  <p className="text-xs sm:text-sm font-sans text-ink-500 mt-1">
                    Solo necesitas tener lista tu documentación:
                  </p>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm font-sans text-ink-700">
                  {[
                    'Ser mayor de 21 años',
                    'Licencia de conducir vigente',
                    'Identificación oficial (INE) vigente',
                    'Comprobante de domicilio no mayor a 3 meses',
                    'Cuenta activa o registro en plataforma de transporte',
                  ].map((req) => (
                    <li key={req} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-cta-50 text-cta flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" strokeWidth={2.5} />
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: BENEFICIOS DE MANEJAR CON GALSA */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-left">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 tracking-tight">
              Beneficios de manejar con GALSA
            </h2>
            <p className="text-sm sm:text-base font-sans text-slate-500 mt-2">
              Más ingresos, menos complicaciones.
            </p>
          </div>

          <MinimalMobileSlider
            itemCount={BENEFITS.length}
            desktopGridClassName="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-10"
            ariaLabel="Beneficios de manejar con GALSA"
          >
            {BENEFITS.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 aspect-square rounded-2xl overflow-hidden bg-slate-100 shrink-0 shadow-none">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-heading font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </MinimalMobileSlider>
        </div>
      </section>

      {/* SECCIÓN 4: EMPIEZA A MANEJAR EN 6 PASOS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-left">
          <div className="max-w-2xl mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 tracking-tight">
              Empieza a manejar en 6 pasos
            </h2>
            <p className="text-sm sm:text-base font-sans text-slate-500 mt-2">
              Diseñamos un proceso ágil para que recibas tu auto sin complicaciones ni trámites eternos.
            </p>
          </div>

          <MinimalMobileSlider
            itemCount={STEPS.length}
            desktopGridClassName="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8"
            ariaLabel="Empieza a manejar en 6 pasos"
          >
            {STEPS.map((step) => (
              <StepFeatureCard
                key={step.num}
                title={step.title}
                description={step.description}
                image={step.image}
                icon={step.icon}
                imageClassName="w-full h-full object-cover object-center"
              />
            ))}
          </MinimalMobileSlider>
        </div>
      </section>

      {/* SECCIÓN 5: BANNER FINAL */}
      <section className="py-10 md:py-14 bg-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="w-full bg-gray-50 rounded-[28px] sm:rounded-[32px] p-6 sm:p-10 md:p-12 lg:p-14 border-0 shadow-none">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
              <div className="w-full lg:w-1/2 flex flex-col items-start text-left space-y-4 sm:space-y-5">
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-heading font-extrabold text-slate-900 leading-tight tracking-tight">
                  Comienza a generar ingresos hoy con GALSA
                </h2>
                <p className="text-sm sm:text-[15px] font-sans text-slate-600 leading-relaxed max-w-lg">
                  Envía tu solicitud en menos de un minuto. Nuestro equipo revisa tu perfil, te asigna una unidad verificada y te acompaña desde el primer viaje.
                </p>
                <div className="pt-2">
                  <a
                    href="/quiero-ser-chofer"
                    onClick={handleApply}
                    className="bg-cta hover:bg-cta-600 inline-flex items-center justify-center gap-2 text-white hover:brightness-110 active:scale-95 font-heading font-semibold text-sm px-7 py-3.5 rounded-xl transition-all shadow-none"
                  >
                    <span>Quiero ser chofer</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[500px] aspect-[16/10] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-slate-100 border-0 shadow-none">
                  <img
                    src="/gls/images/choferes/cta-chofer-banner.jpg?v=299"
                    alt="Empieza a manejar hoy con GALSA Rent"
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
