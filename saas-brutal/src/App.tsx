import { useState, useEffect, useRef } from 'react'
import './App.css'
import {
  ArrowRight,
  Zap,
  Target,
  BarChart3,
  Shield,
  Layers,
  Globe,
  ChevronDown,
  Check,
  X,
  Menu,
  TrendingUp,
  Users,
  Database,
  Cpu,
  Lock,
  Star,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Rocket,
  Eye,
  MousePointerClick,
  CreditCard,
  Repeat,
} from 'lucide-react'

/* ─────────────── COUNTER HOOK ─────────────── */
function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const startTime = Date.now()
          const tick = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            setCount(Math.floor(progress * end))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return { count, ref }
}

/* ─────────────── NAVBAR ─────────────── */
function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-sm brutal-border-b' : 'bg-transparent'
      }`}
      style={scrolled ? { borderBottom: '2px solid #CCFF00' } : {}}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-lime-400 flex items-center justify-center">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
            </div>
            <span className="font-mono-brutal text-lg sm:text-xl font-bold tracking-tighter text-white">
              NEXUS<span className="text-lime-400">_</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {['Sobre', 'Funcionalidades', 'Resultados', 'Metas', 'Planos'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-mono-brutal text-sm text-gray-400 hover:text-lime-400 transition-colors uppercase tracking-wider"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href="#planos" className="font-mono-brutal text-sm text-white hover:text-lime-400 transition-colors">
              Login
            </a>
            <a
              href="#planos"
              className="font-mono-brutal text-sm bg-lime-400 text-black px-5 py-2.5 hover:bg-lime-300 transition-colors font-bold uppercase tracking-wider"
            >
              Comece Agora
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white hover:text-lime-400 transition-colors"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-black border-t-2 border-lime-400">
          <div className="px-4 py-4 space-y-3">
            {['Sobre', 'Funcionalidades', 'Resultados', 'Metas', 'Planos'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block font-mono-brutal text-sm text-gray-400 hover:text-lime-400 py-2 uppercase tracking-wider"
              >
                {item}
              </a>
            ))}
            <a
              href="#planos"
              onClick={() => setOpen(false)}
              className="block font-mono-brutal text-sm bg-lime-400 text-black px-5 py-3 text-center font-bold uppercase tracking-wider mt-4"
            >
              Comece Agora
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

/* ─────────────── MARQUEE ─────────────── */
function MarqueeBanner() {
  const items = [
    'CENTRALIZE TUDO',
    'AUTOMATIZE PROCESSOS',
    'ESCALE RESULTADOS',
    'DOMINE O MERCADO',
    'QUEBRE PARADIGMAS',
    'SEM LIMITES',
    'REVOLUCIONE AGORA',
    'CONTROLE TOTAL',
  ]
  return (
    <div className="bg-lime-400 py-3 overflow-hidden">
      <div className="marquee flex whitespace-nowrap">
        {[...items, ...items].map((text, i) => (
          <span key={i} className="font-mono-brutal text-sm sm:text-base font-bold text-black mx-6 sm:mx-8 uppercase tracking-widest">
            {text} <span className="text-lime-700">///</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ─────────────── HERO ─────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 sm:pt-0 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'linear-gradient(#f5f5f5 1px, transparent 1px), linear-gradient(90deg, #f5f5f5 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Accent circle */}
      <div className="absolute top-1/4 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-lime-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-48 h-48 sm:w-72 sm:h-72 bg-lime-400/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-lime-400/10 border-2 border-lime-400/30 px-4 py-2 mb-6 sm:mb-8">
              <div className="w-2 h-2 bg-lime-400 animate-pulse" />
              <span className="font-mono-brutal text-xs sm:text-sm text-lime-400 uppercase tracking-wider">
                Plataforma SaaS Revolucionaria
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-none tracking-tighter mb-6 sm:mb-8">
              <span className="text-white">NAO E</span>
              <br />
              <span className="text-stroke-accent text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">SERVICO.</span>
              <br />
              <span className="text-lime-400">E CONTROLE</span>
              <span className="text-white">.</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-lg mb-8 sm:mb-10 leading-relaxed">
              O mercado te disse que SaaS e apenas para servicos.{' '}
              <span className="text-white font-semibold">Nos quebramos essa regra.</span> Centralize dados, processos,
              metas e resultados em uma unica plataforma brutal.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#planos"
                className="group inline-flex items-center justify-center gap-3 bg-lime-400 text-black px-6 sm:px-8 py-4 font-mono-brutal font-bold text-sm sm:text-base uppercase tracking-wider hover:bg-lime-300 transition-all brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                Comece Gratis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#sobre"
                className="inline-flex items-center justify-center gap-3 border-2 border-white text-white px-6 sm:px-8 py-4 font-mono-brutal font-bold text-sm sm:text-base uppercase tracking-wider hover:bg-white hover:text-black transition-all"
              >
                Saiba Mais
                <ChevronDown className="w-5 h-5" />
              </a>
            </div>

            <div className="mt-8 sm:mt-12 flex flex-wrap gap-6 sm:gap-8">
              {[
                { num: '10K+', label: 'Empresas' },
                { num: '99.9%', label: 'Uptime' },
                { num: '3x', label: 'Mais Rapido' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-mono-brutal text-2xl sm:text-3xl font-bold text-lime-400">{s.num}</div>
                  <div className="font-mono-brutal text-xs text-gray-500 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Dashboard Preview */}
          <div className="relative mt-8 lg:mt-0">
            <div className="border-2 border-gray-800 bg-gray-950 p-1">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-800">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-3 font-mono-brutal text-xs text-gray-600">nexus_dashboard.app</span>
              </div>
              {/* Dashboard content */}
              <div className="p-4 sm:p-6 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Receita', val: 'R$ 847K', color: 'text-lime-400' },
                    { label: 'Conversao', val: '12.4%', color: 'text-cyan-400' },
                    { label: 'Usuarios', val: '23.1K', color: 'text-purple-400' },
                  ].map((c) => (
                    <div key={c.label} className="border border-gray-800 p-3">
                      <div className="font-mono-brutal text-xs text-gray-500 uppercase">{c.label}</div>
                      <div className={`font-mono-brutal text-base sm:text-lg font-bold ${c.color}`}>{c.val}</div>
                    </div>
                  ))}
                </div>
                {/* Chart simulation */}
                <div className="border border-gray-800 p-4">
                  <div className="font-mono-brutal text-xs text-gray-500 mb-3 uppercase">Performance Mensal</div>
                  <div className="flex items-end gap-1.5 h-24 sm:h-32">
                    {[40, 55, 35, 70, 60, 85, 75, 95, 80, 100, 90, 110].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-lime-400/20 border border-lime-400/40 hover:bg-lime-400/40 transition-colors cursor-pointer"
                        style={{ height: `${(h / 110) * 100}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="font-mono-brutal text-xs text-gray-600">Jan</span>
                    <span className="font-mono-brutal text-xs text-gray-600">Dez</span>
                  </div>
                </div>
                {/* Status bar */}
                <div className="flex items-center gap-3 border border-gray-800 p-3">
                  <div className="w-2 h-2 bg-lime-400 animate-pulse" />
                  <span className="font-mono-brutal text-xs text-gray-400">Todos os sistemas operacionais</span>
                  <span className="ml-auto font-mono-brutal text-xs text-lime-400">ONLINE</span>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-lime-400 text-black p-3 sm:p-4 brutal-shadow-white">
              <Zap className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── ABOUT / MANIFESTO ─────────────── */
function About() {
  return (
    <section id="sobre" className="relative py-20 sm:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="font-mono-brutal text-xs text-lime-400 uppercase tracking-widest mb-4">// manifesto</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6 sm:mb-8 leading-none">
              O MERCADO
              <br />
              <span className="text-lime-400">MENTIU</span>
              <br />
              PRA VOCE.
            </h2>
            <div className="space-y-4 sm:space-y-6 text-gray-400 text-base sm:text-lg leading-relaxed">
              <p>
                Disseram que SaaS serve apenas para oferecer servicos. Um CRM aqui, um ERP ali, uma ferramenta de
                analytics acola.{' '}
                <span className="text-white font-semibold">
                  Fragmentacao. Caos. Perda de controle.
                </span>
              </p>
              <p>
                <span className="text-lime-400 font-bold">NEXUS</span> e a resposta brutal para esse problema.
                Centralizamos <span className="text-white">tudo</span> &mdash; dados, processos, metas, resultados,
                equipes, financeiro &mdash; em uma unica plataforma que voce domina por completo.
              </p>
              <p>
                Nao e um servico. E o{' '}
                <span className="text-lime-400 font-bold">sistema nervoso central</span> do seu negocio.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { icon: Database, title: 'DADOS', desc: 'Centralize todas as fontes em um unico hub' },
              { icon: Cpu, title: 'PROCESSOS', desc: 'Automatize fluxos sem limites de complexidade' },
              { icon: Target, title: 'METAS', desc: 'Defina, acompanhe e esmague objetivos' },
              { icon: TrendingUp, title: 'RESULTADOS', desc: 'Dashboards em tempo real com insights brutais' },
              { icon: Users, title: 'EQUIPES', desc: 'Colaboracao sem friccao entre departamentos' },
              { icon: Lock, title: 'SEGURANCA', desc: 'Criptografia end-to-end em tudo' },
            ].map((item) => (
              <div
                key={item.title}
                className="group border-2 border-gray-800 hover:border-lime-400 p-4 sm:p-6 transition-all duration-300 hover:bg-lime-400/5 cursor-pointer"
              >
                <item.icon className="w-6 h-6 sm:w-8 sm:h-8 text-lime-400 mb-3 sm:mb-4 group-hover:scale-110 transition-transform" />
                <div className="font-mono-brutal text-xs sm:text-sm font-bold text-white mb-1 sm:mb-2 uppercase tracking-wider">
                  {item.title}
                </div>
                <div className="text-xs sm:text-sm text-gray-500 leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── FEATURES ─────────────── */
function Features() {
  const features = [
    {
      icon: Layers,
      title: 'CENTRALIZADOR UNIVERSAL',
      desc: 'Conecte CRM, ERP, Analytics, Financeiro, RH e qualquer sistema em uma interface unica. Sem fragmentacao, sem caos.',
      tag: 'CORE',
    },
    {
      icon: BarChart3,
      title: 'DASHBOARD BRUTAL',
      desc: 'Visualize metricas em tempo real com graficos que nao mentem. Dados crus, sem maquiagem, sem enrolacao.',
      tag: 'ANALYTICS',
    },
    {
      icon: Zap,
      title: 'AUTOMACAO INTELIGENTE',
      desc: 'Crie fluxos de trabalho que se adaptam. Triggers, acoes, condicoes &mdash; tudo no-code com poder de codigo.',
      tag: 'AUTOMACAO',
    },
    {
      icon: Shield,
      title: 'SEGURANCA NIVEL MILITAR',
      desc: 'Criptografia AES-256, autenticacao multi-fator, auditoria completa. Seus dados sao seus. Ponto.',
      tag: 'SEGURANCA',
    },
    {
      icon: Globe,
      title: 'API ABERTA & INTEGRAVEL',
      desc: 'REST, GraphQL, Webhooks. Integre com qualquer servico existente em minutos, nao em semanas.',
      tag: 'DEVS',
    },
    {
      icon: Rocket,
      title: 'ESCALABILIDADE INFINITA',
      desc: 'De 1 a 100.000 usuarios sem perder performance. Infraestrutura distribuida que cresce com voce.',
      tag: 'INFRA',
    },
  ]

  return (
    <section id="funcionalidades" className="relative py-20 sm:py-32 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-20">
          <div className="font-mono-brutal text-xs text-lime-400 uppercase tracking-widest mb-4">
            // funcionalidades
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4 sm:mb-6">
            TUDO QUE VOCE
            <br />
            <span className="text-lime-400">PRECISA.</span> NADA QUE NAO.
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">
            Cada funcionalidade foi projetada para eliminar desperdicio e maximizar controle.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="group relative border-2 border-gray-800 hover:border-lime-400 bg-black p-6 sm:p-8 transition-all duration-300 hover:translate-x-1 hover:translate-y-1"
            >
              <div className="absolute top-4 right-4 font-mono-brutal text-xs text-gray-700 uppercase">
                [{f.tag}]
              </div>
              <f.icon className="w-8 h-8 sm:w-10 sm:h-10 text-lime-400 mb-4 sm:mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-mono-brutal text-base sm:text-lg font-bold text-white mb-2 sm:mb-3 uppercase tracking-wider">
                {f.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-500 leading-relaxed" dangerouslySetInnerHTML={{ __html: f.desc }} />
              <div className="mt-4 sm:mt-6 flex items-center gap-2 text-lime-400 font-mono-brutal text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                Explorar <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── RESULTS FUNNEL ─────────────── */
function ResultsFunnel() {
  const c1 = useCountUp(100000, 2500)
  const c2 = useCountUp(42000, 2500)
  const c3 = useCountUp(8400, 2500)
  const c4 = useCountUp(2520, 2500)
  const c5 = useCountUp(1260, 2500)

  const stages = [
    { label: 'VISITANTES', value: c1.count.toLocaleString('pt-BR'), pct: '100%', width: '100%', icon: Eye, ref: c1.ref },
    { label: 'LEADS CAPTURADOS', value: c2.count.toLocaleString('pt-BR'), pct: '42%', width: '75%', icon: MousePointerClick, ref: c2.ref },
    { label: 'QUALIFICADOS', value: c3.count.toLocaleString('pt-BR'), pct: '20%', width: '55%', icon: Target, ref: c3.ref },
    { label: 'OPORTUNIDADES', value: c4.count.toLocaleString('pt-BR'), pct: '6%', width: '38%', icon: CreditCard, ref: c4.ref },
    { label: 'CLIENTES', value: c5.count.toLocaleString('pt-BR'), pct: '3%', width: '25%', icon: Repeat, ref: c5.ref },
  ]

  return (
    <section id="resultados" className="relative py-20 sm:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-20">
          <div className="font-mono-brutal text-xs text-lime-400 uppercase tracking-widest mb-4">
            // funil de resultados
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4 sm:mb-6">
            FUNIL QUE
            <br />
            <span className="text-lime-400">CONVERTE.</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">
            Visualize cada etapa do seu funil em tempo real. Identifique gargalos. Otimize conversoes. Escale receita.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4">
          {stages.map((stage, i) => (
            <div key={i} ref={stage.ref} className="group">
              <div
                className="relative border-2 border-gray-800 hover:border-lime-400 bg-gray-950 transition-all duration-300 overflow-hidden"
                style={{ width: stage.width, marginLeft: 'auto', marginRight: 'auto' }}
              >
                {/* Fill bar */}
                <div
                  className="absolute inset-0 bg-lime-400/5 group-hover:bg-lime-400/10 transition-colors"
                />
                <div className="relative flex items-center justify-between p-4 sm:p-6">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <stage.icon className="w-5 h-5 sm:w-6 sm:h-6 text-lime-400" />
                    <div>
                      <div className="font-mono-brutal text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                        {stage.label}
                      </div>
                      <div className="font-mono-brutal text-xs text-gray-600 mt-0.5">Etapa {i + 1}/5</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono-brutal text-lg sm:text-2xl font-bold text-lime-400">{stage.value}</div>
                    <div className="font-mono-brutal text-xs text-gray-600">{stage.pct} do total</div>
                  </div>
                </div>
              </div>
              {i < stages.length - 1 && (
                <div className="flex justify-center py-1">
                  <ChevronDown className="w-5 h-5 text-gray-700" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Conversion highlight */}
        <div className="mt-12 sm:mt-16 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Taxa de Conversao', value: '3.0%', desc: 'Visitante para Cliente' },
            { label: 'Ticket Medio', value: 'R$ 2.4K', desc: 'Por conversao' },
            { label: 'ROI Medio', value: '847%', desc: 'Retorno sobre investimento' },
          ].map((m) => (
            <div key={m.label} className="border-2 border-lime-400/30 bg-lime-400/5 p-4 sm:p-6 text-center">
              <div className="font-mono-brutal text-2xl sm:text-3xl font-bold text-lime-400">{m.value}</div>
              <div className="font-mono-brutal text-xs sm:text-sm font-bold text-white mt-1 uppercase">{m.label}</div>
              <div className="text-xs text-gray-600 mt-1">{m.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── GOALS LISTING ─────────────── */
function GoalsListing() {
  const [activeGoal, setActiveGoal] = useState(0)

  const goals = [
    {
      title: 'CRESCIMENTO DE RECEITA',
      target: 'R$ 2M',
      current: 'R$ 1.4M',
      pct: 70,
      status: 'em andamento',
      tasks: [
        { text: 'Implementar upsell automatico', done: true },
        { text: 'Lancar programa de indicacao', done: true },
        { text: 'Expandir para mercado LATAM', done: false },
        { text: 'Fechar 50 enterprise deals', done: false },
      ],
    },
    {
      title: 'AQUISICAO DE USUARIOS',
      target: '50K',
      current: '32K',
      pct: 64,
      status: 'em andamento',
      tasks: [
        { text: 'Campanha de growth hacking', done: true },
        { text: 'Parcerias estrategicas B2B', done: true },
        { text: 'Otimizar CAC para < R$50', done: true },
        { text: 'Escalar marketing de conteudo', done: false },
      ],
    },
    {
      title: 'RETENCAO & ENGAJAMENTO',
      target: '95%',
      current: '91%',
      pct: 96,
      status: 'quase la',
      tasks: [
        { text: 'Onboarding personalizado por segmento', done: true },
        { text: 'Sistema de gamificacao', done: true },
        { text: 'NPS automatizado mensal', done: true },
        { text: 'Programa de sucesso do cliente', done: false },
      ],
    },
    {
      title: 'PERFORMANCE TECNICA',
      target: '99.99%',
      current: '99.95%',
      pct: 99,
      status: 'excelente',
      tasks: [
        { text: 'Migrar para infraestrutura multi-cloud', done: true },
        { text: 'Implementar CDN global', done: true },
        { text: 'Zero-downtime deployments', done: true },
        { text: 'Auto-scaling inteligente', done: true },
      ],
    },
  ]

  const goal = goals[activeGoal]

  return (
    <section id="metas" className="relative py-20 sm:py-32 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-20">
          <div className="font-mono-brutal text-xs text-lime-400 uppercase tracking-widest mb-4">
            // metas & objetivos
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4 sm:mb-6">
            DEFINA. ACOMPANHE.
            <br />
            <span className="text-lime-400">ESMAGUE.</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">
            Sistema de metas com tracking em tempo real. Veja exatamente onde voce esta e o que falta para dominar.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Goal selector */}
          <div className="space-y-3">
            {goals.map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveGoal(i)}
                className={`w-full text-left p-4 sm:p-5 border-2 transition-all duration-300 ${
                  i === activeGoal
                    ? 'border-lime-400 bg-lime-400/5'
                    : 'border-gray-800 hover:border-gray-600 bg-black'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-brutal text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                    {g.title}
                  </span>
                  <span
                    className={`font-mono-brutal text-xs px-2 py-0.5 ${
                      g.pct >= 95
                        ? 'bg-green-400/20 text-green-400'
                        : g.pct >= 60
                        ? 'bg-yellow-400/20 text-yellow-400'
                        : 'bg-red-400/20 text-red-400'
                    }`}
                  >
                    {g.pct}%
                  </span>
                </div>
                {/* Progress bar */}
                <div className="w-full h-1.5 bg-gray-800">
                  <div
                    className={`h-full transition-all duration-700 ${
                      g.pct >= 95 ? 'bg-green-400' : g.pct >= 60 ? 'bg-yellow-400' : 'bg-red-400'
                    }`}
                    style={{ width: `${g.pct}%` }}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Goal detail */}
          <div className="lg:col-span-2 border-2 border-gray-800 bg-black p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-4">
              <div>
                <div className="font-mono-brutal text-lg sm:text-xl font-bold text-white uppercase tracking-wider">
                  {goal.title}
                </div>
                <div className="font-mono-brutal text-xs text-gray-600 uppercase mt-1">
                  Status: <span className="text-lime-400">{goal.status}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="text-right">
                  <div className="font-mono-brutal text-xs text-gray-600 uppercase">Atual</div>
                  <div className="font-mono-brutal text-xl sm:text-2xl font-bold text-white">{goal.current}</div>
                </div>
                <ArrowRight className="w-5 h-5 text-lime-400" />
                <div className="text-right">
                  <div className="font-mono-brutal text-xs text-gray-600 uppercase">Meta</div>
                  <div className="font-mono-brutal text-xl sm:text-2xl font-bold text-lime-400">{goal.target}</div>
                </div>
              </div>
            </div>

            {/* Big progress bar */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-brutal text-xs text-gray-500 uppercase">Progresso</span>
                <span className="font-mono-brutal text-sm font-bold text-lime-400">{goal.pct}%</span>
              </div>
              <div className="w-full h-3 sm:h-4 bg-gray-900 border border-gray-800">
                <div
                  className="h-full bg-lime-400 transition-all duration-700"
                  style={{ width: `${goal.pct}%` }}
                />
              </div>
            </div>

            {/* Tasks */}
            <div>
              <div className="font-mono-brutal text-xs text-gray-600 uppercase tracking-widest mb-4">
                Tarefas Vinculadas
              </div>
              <div className="space-y-2 sm:space-y-3">
                {goal.tasks.map((t, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-3 border transition-colors ${
                      t.done ? 'border-gray-800 bg-gray-950' : 'border-gray-800 hover:border-lime-400/30'
                    }`}
                  >
                    {t.done ? (
                      <CheckCircle2 className="w-5 h-5 text-lime-400 flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-700 flex-shrink-0" />
                    )}
                    <span
                      className={`font-mono-brutal text-xs sm:text-sm ${
                        t.done ? 'text-gray-600 line-through' : 'text-white'
                      }`}
                    >
                      {t.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── SOCIAL PROOF ─────────────── */
function SocialProof() {
  const testimonials = [
    {
      name: 'Carlos Mendes',
      role: 'CEO — TechScale',
      text: 'Cancelamos 7 ferramentas diferentes depois de migrar para o NEXUS. O ROI foi absurdo ja no primeiro mes.',
      stars: 5,
    },
    {
      name: 'Ana Rodriguez',
      role: 'COO — FastGrowth',
      text: 'A visibilidade que temos agora e brutal. Cada metrica, cada processo, cada meta — tudo em um lugar. Nunca mais volto atras.',
      stars: 5,
    },
    {
      name: 'Rafael Costa',
      role: 'CTO — DataDrive',
      text: 'A API aberta do NEXUS nos permitiu integrar tudo em 3 dias. O time de dev ficou impressionado com a documentacao.',
      stars: 5,
    },
  ]

  return (
    <section className="relative py-20 sm:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="font-mono-brutal text-xs text-lime-400 uppercase tracking-widest mb-4">// depoimentos</div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter">
            QUEM USA, <span className="text-lime-400">DOMINA.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="border-2 border-gray-800 hover:border-lime-400 bg-gray-950 p-6 sm:p-8 transition-all duration-300 group">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} className="w-4 h-4 fill-lime-400 text-lime-400" />
                ))}
              </div>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="border-t border-gray-800 pt-4">
                <div className="font-mono-brutal text-sm font-bold text-white">{t.name}</div>
                <div className="font-mono-brutal text-xs text-gray-600">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── PRICING ─────────────── */
function Pricing() {
  const [annual, setAnnual] = useState(true)

  const plans = [
    {
      name: 'STARTER',
      price: annual ? 97 : 127,
      desc: 'Para quem esta comecando a centralizar.',
      features: [
        { text: 'Ate 5 usuarios', included: true },
        { text: 'Dashboard basico', included: true },
        { text: '3 integracoes', included: true },
        { text: 'Funil de resultados', included: true },
        { text: 'Metas & objetivos', included: false },
        { text: 'API access', included: false },
        { text: 'Suporte prioritario', included: false },
      ],
      cta: 'Comecar Gratis',
      popular: false,
    },
    {
      name: 'SCALE',
      price: annual ? 297 : 397,
      desc: 'Para times que querem escalar resultados.',
      features: [
        { text: 'Ate 50 usuarios', included: true },
        { text: 'Dashboard avancado', included: true },
        { text: 'Integracoes ilimitadas', included: true },
        { text: 'Funil de resultados', included: true },
        { text: 'Metas & objetivos', included: true },
        { text: 'API access', included: true },
        { text: 'Suporte prioritario', included: false },
      ],
      cta: 'Escalar Agora',
      popular: true,
    },
    {
      name: 'ENTERPRISE',
      price: annual ? 797 : 997,
      desc: 'Controle total. Sem limites. Sem compromissos.',
      features: [
        { text: 'Usuarios ilimitados', included: true },
        { text: 'Dashboard personalizado', included: true },
        { text: 'Integracoes ilimitadas', included: true },
        { text: 'Funil de resultados', included: true },
        { text: 'Metas & objetivos', included: true },
        { text: 'API access dedicada', included: true },
        { text: 'Suporte 24/7 dedicado', included: true },
      ],
      cta: 'Falar com Vendas',
      popular: false,
    },
  ]

  return (
    <section id="planos" className="relative py-20 sm:py-32 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="font-mono-brutal text-xs text-lime-400 uppercase tracking-widest mb-4">// planos</div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4 sm:mb-6">
            PRECO <span className="text-lime-400">JUSTO.</span>
            <br />
            VALOR BRUTAL.
          </h2>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 border-2 border-gray-800 p-1 mt-4 sm:mt-6">
            <button
              onClick={() => setAnnual(false)}
              className={`font-mono-brutal text-xs sm:text-sm px-4 sm:px-6 py-2 uppercase tracking-wider transition-colors ${
                !annual ? 'bg-lime-400 text-black font-bold' : 'text-gray-500 hover:text-white'
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`font-mono-brutal text-xs sm:text-sm px-4 sm:px-6 py-2 uppercase tracking-wider transition-colors ${
                annual ? 'bg-lime-400 text-black font-bold' : 'text-gray-500 hover:text-white'
              }`}
            >
              Anual <span className="text-xs">(~25% off)</span>
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative border-2 p-6 sm:p-8 transition-all duration-300 ${
                plan.popular
                  ? 'border-lime-400 bg-lime-400/5 brutal-shadow'
                  : 'border-gray-800 hover:border-gray-600 bg-black'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime-400 text-black font-mono-brutal text-xs font-bold px-4 py-1 uppercase tracking-wider">
                  Mais Popular
                </div>
              )}

              <div className="font-mono-brutal text-sm font-bold text-white uppercase tracking-widest mb-2">
                {plan.name}
              </div>
              <div className="mb-4">
                <span className="font-mono-brutal text-4xl sm:text-5xl font-black text-white">
                  R${plan.price}
                </span>
                <span className="font-mono-brutal text-sm text-gray-600">/mes</span>
              </div>
              <p className="text-sm text-gray-500 mb-6 sm:mb-8">{plan.desc}</p>

              <div className="space-y-3 mb-6 sm:mb-8">
                {plan.features.map((f, fi) => (
                  <div key={fi} className="flex items-center gap-3">
                    {f.included ? (
                      <Check className="w-4 h-4 text-lime-400 flex-shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-gray-700 flex-shrink-0" />
                    )}
                    <span
                      className={`font-mono-brutal text-xs sm:text-sm ${
                        f.included ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      {f.text}
                    </span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-3 sm:py-4 font-mono-brutal text-sm font-bold uppercase tracking-wider transition-all ${
                  plan.popular
                    ? 'bg-lime-400 text-black hover:bg-lime-300'
                    : 'border-2 border-white text-white hover:bg-white hover:text-black'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────── FINAL CTA ─────────────── */
function FinalCTA() {
  return (
    <section className="relative py-20 sm:py-32 bg-black overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'linear-gradient(#CCFF00 1px, transparent 1px), linear-gradient(90deg, #CCFF00 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-lime-400/10 border-2 border-lime-400/30 px-4 py-2 mb-6 sm:mb-8">
          <Zap className="w-4 h-4 text-lime-400" />
          <span className="font-mono-brutal text-xs text-lime-400 uppercase tracking-wider">
            Pronto para centralizar?
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter mb-6 sm:mb-8 leading-none">
          PARE DE
          <br />
          <span className="text-lime-400">FRAGMENTAR.</span>
          <br />
          COMECE A <span className="text-stroke-accent text-3xl sm:text-4xl md:text-5xl lg:text-7xl">DOMINAR.</span>
        </h2>

        <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed">
          Junte-se a mais de 10.000 empresas que ja centralizaram tudo em uma unica plataforma brutal.
          Teste gratis por 14 dias. Sem cartao. Sem compromisso.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#planos"
            className="group inline-flex items-center justify-center gap-3 bg-lime-400 text-black px-8 sm:px-12 py-4 sm:py-5 font-mono-brutal font-bold text-sm sm:text-base uppercase tracking-wider hover:bg-lime-300 transition-all brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none pulse-glow"
          >
            Comece Gratis Agora
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 sm:gap-8 text-gray-600 font-mono-brutal text-xs uppercase tracking-wider">
          <span className="flex items-center gap-2">
            <Check className="w-4 h-4 text-lime-400" /> 14 dias gratis
          </span>
          <span className="flex items-center gap-2">
            <Check className="w-4 h-4 text-lime-400" /> Sem cartao
          </span>
          <span className="flex items-center gap-2">
            <Check className="w-4 h-4 text-lime-400" /> Cancele quando quiser
          </span>
        </div>
      </div>
    </section>
  )
}

/* ─────────────── FOOTER ─────────────── */
function Footer() {
  return (
    <footer className="bg-gray-950 border-t-2 border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-lime-400 flex items-center justify-center">
                <Zap className="w-5 h-5 text-black" />
              </div>
              <span className="font-mono-brutal text-lg font-bold text-white">
                NEXUS<span className="text-lime-400">_</span>
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              O centralizador brutal para empresas que recusam mediocridade.
            </p>
          </div>

          {/* Links */}
          {[
            {
              title: 'Produto',
              links: ['Funcionalidades', 'Integracoes', 'Precos', 'Changelog', 'Roadmap'],
            },
            {
              title: 'Empresa',
              links: ['Sobre', 'Blog', 'Carreiras', 'Contato', 'Imprensa'],
            },
            {
              title: 'Recursos',
              links: ['Documentacao', 'API Reference', 'Status', 'Suporte', 'Comunidade'],
            },
          ].map((col) => (
            <div key={col.title}>
              <div className="font-mono-brutal text-xs font-bold text-white uppercase tracking-widest mb-4">
                {col.title}
              </div>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-mono-brutal text-xs text-gray-600 hover:text-lime-400 transition-colors uppercase tracking-wider"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono-brutal text-xs text-gray-700 uppercase tracking-wider">
            &copy; 2026 NEXUS_ — Todos os direitos reservados.
          </div>
          <div className="flex gap-4 sm:gap-6">
            {['Termos', 'Privacidade', 'Cookies'].map((l) => (
              <a key={l} href="#" className="font-mono-brutal text-xs text-gray-700 hover:text-lime-400 transition-colors uppercase tracking-wider">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────── MAIN APP ─────────────── */
function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <MarqueeBanner />
      <About />
      <Features />
      <ResultsFunnel />
      <GoalsListing />
      <SocialProof />
      <Pricing />
      <FinalCTA />
      <Footer />
    </div>
  )
}

export default App
