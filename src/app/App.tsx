import { useState, CSSProperties } from 'react';
import { motion } from 'motion/react';
import {
  Menu, X, Droplets, Filter, Leaf,
  CheckCircle, XCircle, ArrowDown, Sun, Moon,
} from 'lucide-react';
import logoImg from '../imports/logo.png';
import { EcoQuintalLogo } from './components/EcoQuintalLogo';

// Adicione estes imports junto com os outros lá no topo:
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { Suspense } from 'react';

import CozinhaEcoquintal from './components/Cozinha_ecoquintal';
import FiltroCorte from './components/Sistema_ecoquintal';
// ─── Brand Palette (invariant across modes) ───────────────────────────────────
const BLUE       = '#5B9AB8';  // Water Blue   — interaction / CTA
const BLUE_D     = '#4A7A94';  // Water Blue dark — hover gradient
const GREEN      = '#7A9A3E';  // Leaf Green   — nature / success
const GREEN_D    = '#5C8A2E';  // Leaf Green dark
const GOLD       = '#C4A46B';  // Beige / Gold — decorative
const AMBER_WARN = '#C27836';  // Amber        — dark-mode warn tint
const RED_WARN   = '#C04040';  // Rose         — light-mode warn tint

// ─── Theme Tokens ─────────────────────────────────────────────────────────────
const DARK = {
  bg:                '#070E0A',
  navBg:             'rgba(7,14,10,0.87)',
  navBorder:         'rgba(255,255,255,0.05)',
  navLink:           '#8A9BAA',
  navLinkHover:      BLUE,
  cardBg:            'rgba(255,255,255,0.04)',
  cardBorder:        'rgba(91,154,184,0.16)',
  cardBorderHover:   'rgba(91,154,184,0.42)',
  cardShadow:        'inset 0 1px 0 rgba(255,255,255,0.06)',
  cardShadowHover:   (g: string): string => `0 0 32px ${g}, inset 0 1px 0 rgba(255,255,255,0.06)`,
  blur:              'blur(22px)',
  text:              '#EEF2F3',
  textMuted:         '#8A9BAA',
  textSubtle:        '#4A5F6B',
  divider:           'rgba(255,255,255,0.06)',
  accentBlue:        BLUE,
  accentGreen:       GREEN,
  // eye-brow badges
  badgeBlueBg:       'rgba(91,154,184,0.10)',
  badgeBlueBorder:   'rgba(91,154,184,0.26)',
  badgeBlueColor:    BLUE,
  badgeGreenBg:      'rgba(122,154,62,0.10)',
  badgeGreenBorder:  'rgba(122,154,62,0.26)',
  badgeGreenColor:   GREEN,
  // guide panels
  safeCardBg:        'rgba(122,154,62,0.06)',
  safeCardBorder:    'rgba(122,154,62,0.32)',
  safeCardBorderH:   'rgba(122,154,62,0.58)',
  safeCardGlow:      '0 0 40px rgba(122,154,62,0.16)',
  safeItemBg:        'rgba(122,154,62,0.05)',
  safeItemBorder:    'rgba(122,154,62,0.10)',
  safeItemBgH:       'rgba(122,154,62,0.10)',
  safeItemBorderH:   'rgba(122,154,62,0.22)',
  safeTitle:         GREEN,
  safeIconBg:        `linear-gradient(135deg, ${GREEN}, ${GREEN_D})`,
  safeIconGlow:      '0 0 24px rgba(122,154,62,0.38)',
  safeDot:           GREEN,
  safeDotGlow:       '0 0 8px rgba(122,154,62,0.5)',
  warnCardBg:        'rgba(194,120,54,0.06)',
  warnCardBorder:    'rgba(194,120,54,0.28)',
  warnCardBorderH:   'rgba(194,120,54,0.52)',
  warnCardGlow:      '0 0 40px rgba(194,120,54,0.14)',
  warnItemBg:        'rgba(194,120,54,0.05)',
  warnItemBorder:    'rgba(194,120,54,0.10)',
  warnItemBgH:       'rgba(194,120,54,0.10)',
  warnItemBorderH:   'rgba(194,120,54,0.22)',
  warnTitle:         AMBER_WARN,
  warnIconBg:        `linear-gradient(135deg, ${AMBER_WARN}, #9A5E28)`,
  warnIconGlow:      '0 0 24px rgba(194,120,54,0.32)',
  warnDot:           AMBER_WARN,
  warnNoteL:         '3px solid ' + AMBER_WARN,
  warnNoteBg:        'rgba(194,120,54,0.08)',
  warnNoteColor:     AMBER_WARN,
  // placeholder 3D cards
  ph3dBg:            'linear-gradient(145deg, rgba(91,154,184,0.08) 0%, rgba(122,154,62,0.04) 50%, rgba(255,255,255,0.02) 100%)',
  ph3dBorder:        'rgba(91,154,184,0.22)',
  ph3dCornerA:       'rgba(91,154,184,0.40)',
  ph3dCornerB:       'rgba(122,154,62,0.30)',
  ph3dBoxShadow:     'inset 0 1px 0 rgba(255,255,255,0.05), 0 32px 64px rgba(0,0,0,0.4)',
  // timeline
  timelineLine:      `linear-gradient(to bottom, ${BLUE}, ${GREEN}, ${GOLD})`,
  // metrics
  metricsBg:         'rgba(255,255,255,0.04)',
  metricsBorder:     (c: string): string => `${c}28`,
  // footer
  footerBg:          'linear-gradient(to bottom, transparent, rgba(2,6,3,0.6))',
  footerBorder:      'rgba(255,255,255,0.05)',
  teamColor:         'rgba(200,210,210,0.38)',
};

const LIGHT = {
  bg:                '#F8FAF9',
  navBg:             'rgba(248,250,249,0.95)',
  navBorder:         'rgba(0,0,0,0.07)',
  navLink:           '#5A7080',
  navLinkHover:      BLUE_D,
  cardBg:            '#FFFFFF',
  cardBorder:        '#DAE6EA',
  cardBorderHover:   'rgba(91,154,184,0.48)',
  cardShadow:        '0 2px 16px rgba(0,0,0,0.055)',
  cardShadowHover:   (_g: string): string => '0 6px 28px rgba(0,0,0,0.10)',
  blur:              'blur(0px)',
  text:              '#1A2B35',
  textMuted:         '#5A7080',
  textSubtle:        '#9EB0BA',
  divider:           'rgba(0,0,0,0.07)',
  accentBlue:        BLUE_D,
  accentGreen:       GREEN_D,
  badgeBlueBg:       'rgba(74,122,148,0.07)',
  badgeBlueBorder:   'rgba(74,122,148,0.20)',
  badgeBlueColor:    BLUE_D,
  badgeGreenBg:      'rgba(92,138,46,0.07)',
  badgeGreenBorder:  'rgba(92,138,46,0.20)',
  badgeGreenColor:   GREEN_D,
  safeCardBg:        'rgba(90,140,50,0.04)',
  safeCardBorder:    'rgba(90,140,50,0.30)',
  safeCardBorderH:   'rgba(90,140,50,0.54)',
  safeCardGlow:      '0 6px 28px rgba(90,140,50,0.10)',
  safeItemBg:        'rgba(90,140,50,0.04)',
  safeItemBorder:    'rgba(90,140,50,0.11)',
  safeItemBgH:       'rgba(90,140,50,0.09)',
  safeItemBorderH:   'rgba(90,140,50,0.22)',
  safeTitle:         GREEN_D,
  safeIconBg:        `linear-gradient(135deg, ${GREEN_D}, #487225)`,
  safeIconGlow:      '0 2px 16px rgba(92,138,46,0.22)',
  safeDot:           GREEN_D,
  safeDotGlow:       'none',
  warnCardBg:        'rgba(192,64,64,0.03)',
  warnCardBorder:    'rgba(192,64,64,0.26)',
  warnCardBorderH:   'rgba(192,64,64,0.48)',
  warnCardGlow:      '0 6px 28px rgba(192,64,64,0.08)',
  warnItemBg:        'rgba(192,64,64,0.03)',
  warnItemBorder:    'rgba(192,64,64,0.10)',
  warnItemBgH:       'rgba(192,64,64,0.07)',
  warnItemBorderH:   'rgba(192,64,64,0.20)',
  warnTitle:         RED_WARN,
  warnIconBg:        `linear-gradient(135deg, ${RED_WARN}, #962C2C)`,
  warnIconGlow:      '0 2px 16px rgba(192,64,64,0.20)',
  warnDot:           RED_WARN,
  warnNoteL:         '3px solid ' + RED_WARN,
  warnNoteBg:        'rgba(192,64,64,0.06)',
  warnNoteColor:     RED_WARN,
  ph3dBg:            'linear-gradient(145deg, rgba(91,154,184,0.06) 0%, rgba(122,154,62,0.03) 50%, rgba(255,255,255,0.6) 100%)',
  ph3dBorder:        'rgba(91,154,184,0.24)',
  ph3dCornerA:       'rgba(91,154,184,0.38)',
  ph3dCornerB:       'rgba(122,154,62,0.28)',
  ph3dBoxShadow:     '0 2px 40px rgba(0,0,0,0.07)',
  timelineLine:      `linear-gradient(to bottom, ${BLUE_D}, ${GREEN_D}, ${GOLD})`,
  metricsBg:         '#FFFFFF',
  metricsBorder:     (c: string): string => `${c}30`,
  footerBg:          'linear-gradient(to bottom, transparent, rgba(210,225,220,0.35))',
  footerBorder:      'rgba(0,0,0,0.06)',
  teamColor:         'rgba(80,100,108,0.45)',
};

type Theme = typeof DARK;

// ─── Helper ───────────────────────────────────────────────────────────────────
function glassCard(t: Theme, extra: CSSProperties = {}): CSSProperties {
  return {
    background: t.cardBg,
    border: `1px solid ${t.cardBorder}`,
    backdropFilter: t.blur,
    WebkitBackdropFilter: t.blur,
    boxShadow: t.cardShadow,
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
    ...extra,
  };
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t: Theme = isDark ? DARK : LIGHT;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileMenuOpen(false);
  };

const metrics = [
    { value: '90L',  ref: '[1]', label: 'economizados por dia',          sub: 'em média por residência',           color: BLUE,  glowDark: 'rgba(91,154,184,0.30)',   glowLight: 'rgba(91,154,184,0.14)' },
    { value: '10×',  ref: '[2]', label: 'mais barato',                   sub: 'vs. sistemas comerciais',           color: GREEN, glowDark: 'rgba(122,154,62,0.28)',   glowLight: 'rgba(122,154,62,0.12)' },
    { value: '100%', ref: '[3]', label: 'sustentável',                   sub: 'ciclo fechado de reaproveitamento',  color: GOLD,  glowDark: 'rgba(196,166,107,0.28)',  glowLight: 'rgba(196,166,107,0.12)' },
  ];

  const steps = [
    {
      num: '01', icon: <Droplets className="w-5 h-5" />, color: BLUE, glowDark: 'rgba(91,154,184,0.22)',
      title: 'O Desvio da Água',
      desc: 'Adaptação simples na saída do chuveiro usando tubos de PVC para captar a água antes de ir ao esgoto.',
      detail: 'Material: Tubo PVC 50mm, conexões T, válvula de desvio',
    },
    {
      num: '02', icon: <Filter className="w-5 h-5" />, color: GREEN, glowDark: 'rgba(122,154,62,0.20)',
      title: 'O Filtro Físico',
      desc: 'Filtro de baixo custo com recipiente reciclado e três camadas: brita (drenagem), tela nylon (separação) e areia fina (retenção).',
      detail: 'Material: Balde reciclado, brita, tela nylon, areia fina',
    },
    {
      num: '03', icon: <Leaf className="w-5 h-5" />, color: GOLD, glowDark: 'rgba(196,166,107,0.20)',
      title: 'A Irrigação Segura',
      desc: 'Direcionamento da água limpa por gravidade diretamente para a raiz do pomar, sem necessidade de bomba.',
      detail: 'Plantas ideais: Bananeiras, mamoeiros, hortaliças',
    },
  ];

const teamMembers = [
    { short: 'Carlos Henrique', full: 'Carlos Henrique de Souza Santana Santiago', img: '/imgs/carlos.jpg' },
    { short: 'Cauane Teles',    full: 'Cauane de Almeida Teles', img: '/imgs/cauane.jpeg' },
    { short: 'Náthale Lima',    full: 'Náthale Beatriz Souza Lima', img: '/imgs/nathane.jpg' },
    { short: 'Emerson Lucas',   full: 'Emerson Lucas Sacramento Lima', img: '/imgs/emerson_lucas.jpeg' },
    { short: 'Gustavo Nonato',  full: 'Gustavo Bezerra Nonato', img: '/imgs/gustavo.jpeg' },
    { short: 'Hudnei Santana',  full: 'Hudnei Sued Passos Santana', img: '/imgs/hudnei.jpg' },
    { short: 'Izabelle Barros', full: 'Izabelle Araujo Barros', img: '/imgs/izabelle.png' },
    { short: 'João Victor',     full: 'João Victor Silva dos Santos', img: '/imgs/joao_victor.jpeg' },
    { short: 'Taíssa Gusmão',   full: 'Taíssa das Virgens Moreira Gusmão', img: '/imgs/taissa.jpeg' },
    { short: 'Luan Antunes',    full: 'Luan Antunes Brito Silva', img: '/imgs/luan.jpeg' },
  ];

  const teatcher = [
        { short: 'Vinicius', full: 'Vinicius Ferreira De Sa', img: '/imgs/professor_vinicius.png' }
  ];

  const safeProducts  = ['Sabonetes neutros em barra', 'Xampus sem sal', 'Condicionadores leves'];
  const warnProducts  = ['Água sanitária', 'Desinfetantes pesados', 'Soda cáustica'];

  // ── Nav link shared style ──────────────────────────────────────────────────
  const navLinkBase: CSSProperties = {
    color: t.navLink,
    transition: 'color 0.2s ease',
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.875rem',
    letterSpacing: '0.01em',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  };

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{ background: t.bg, color: t.text, transition: 'background-color 0.35s ease, color 0.25s ease' }}
    >
      {/* ════════════════════════════════════════════════════════════════════
          NAVBAR
      ════════════════════════════════════════════════════════════════════ */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: t.navBg,
          borderBottom: `1px solid ${t.navBorder}`,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          transition: 'background 0.35s ease, border-color 0.35s ease',
        }}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-[72px]">

            {/* Logo — PNG (transparent, works on both backgrounds) */}
            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={logoImg}
                alt="EcoQuintal — Reúso de Água Doméstica"
                className="h-20 w-auto object-contain"
                style={{ filter: isDark ? 'brightness(1)' : 'none' }}
              />
            </motion.div>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-7">
              {[
                { label: 'Início',                id: 'projeto'  },
                { label: 'Como Montar',           id: 'tutorial' },
                { label: 'Guia de Sobrevivência', id: 'guia'     },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  style={navLinkBase}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = t.navLinkHover)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = t.navLink)}
                >
                  {item.label}
                </button>
              ))}

              {/* Theme toggle pill */}
              <button
                onClick={() => setIsDark(!isDark)}
                className="flex items-center gap-2 px-4 py-2 rounded-full transition-all"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.05)',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)'}`,
                  color: isDark ? '#F0C84A' : BLUE_D,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
                aria-label="Alternar tema"
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </nav>

            {/* Mobile: theme + burger */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg transition-colors"
                style={{ color: isDark ? '#F0C84A' : BLUE_D, background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)', border: 'none', cursor: 'pointer' }}
                aria-label="Alternar tema"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg transition-colors"
                style={{ color: t.text, background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)', border: 'none', cursor: 'pointer' }}
                aria-label="Abrir menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <motion.nav
              className="md:hidden py-5"
              style={{ borderTop: `1px solid ${t.divider}` }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex flex-col gap-4">
                {[
                  { label: 'Início',                id: 'projeto'  },
                  { label: 'Como Montar',           id: 'tutorial' },
                  { label: 'Guia de Sobrevivência', id: 'guia'     },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    style={{ ...navLinkBase, textAlign: 'left', fontSize: '1rem' }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = t.navLinkHover)}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = t.navLink)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.nav>
          )}
        </div>
      </header>

      {/* ════════════════════════════════════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════════════════════════════════ */}
      <section id="projeto" className="pt-32 pb-20 px-6 lg:px-12 min-h-screen flex items-center">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* ── Left: Text ── */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Eye-brow badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase"
                style={{
                  background: t.badgeBlueBg,
                  border: `1px solid ${t.badgeBlueBorder}`,
                  color: t.badgeBlueColor,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: t.accentBlue }} />
                Reúso de Água Doméstica
              </div>

              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.08]"
                style={{ fontFamily: "'Poppins', sans-serif", color: t.text }}
              >
                Transforme a{' '}
                <span style={{ color: t.accentBlue }}>água do seu banho</span>{' '}
                em irrigação inteligente
              </h1>

              <p style={{ color: t.textMuted, fontFamily: "'Inter', sans-serif", lineHeight: '1.7', maxWidth: '38rem' }}>
                Sistema de baixo custo para reutilizar águas cinzentas.
                Tecnologia verde que reduz consumo e irriga de forma sustentável.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                {/* Primary CTA — Water Blue gradient */}
                <button
                  onClick={() => scrollTo('tutorial')}
                  className="px-8 py-4 rounded-xl text-white transition-all hover:scale-105 hover:brightness-110"
                  style={{
                    background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_D} 100%)`,
                    boxShadow: isDark ? `0 0 28px rgba(91,154,184,0.42)` : `0 4px 18px rgba(91,154,184,0.30)`,
                    fontFamily: "'Inter', sans-serif",
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Ver Tutorial
                </button>

                {/* Secondary CTA — Leaf Green outline */}
                <button
                  onClick={() => scrollTo('guia')}
                  className="px-8 py-4 rounded-xl transition-all hover:scale-105"
                  style={{
                    border: `2px solid ${isDark ? 'rgba(122,154,62,0.48)' : 'rgba(92,138,46,0.42)'}`,
                    color: t.accentGreen,
                    background: 'transparent',
                    fontFamily: "'Inter', sans-serif",
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = isDark ? 'rgba(122,154,62,0.10)' : 'rgba(92,138,46,0.07)';
                    (e.currentTarget as HTMLButtonElement).style.borderColor = t.accentGreen;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    (e.currentTarget as HTMLButtonElement).style.borderColor = isDark ? 'rgba(122,154,62,0.48)' : 'rgba(92,138,46,0.42)';
                  }}
                >
                  Guia de Sobrevivência
                </button>
              </div>
            </motion.div>

            {/* ── Right: 3D Model Placeholder ── */}
<motion.div
  className="relative"
  initial={{ opacity: 0, scale: 0.93 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.25 }}
>
  {isDark && (
    <div
      className="absolute inset-0 rounded-3xl blur-3xl opacity-20 pointer-events-none"
      style={{ background: `radial-gradient(ellipse at center, ${BLUE} 0%, transparent 70%)` }}
    />
  )}

  <div
    className="relative w-full min-h-[440px] lg:min-h-[520px] rounded-3xl overflow-hidden"
    style={{
      background: t.ph3dBg,
      border: `1px solid ${t.ph3dBorder}`,
      backdropFilter: isDark ? t.blur : 'none',
      WebkitBackdropFilter: isDark ? t.blur : 'none',
      boxShadow: t.ph3dBoxShadow,
    }}
  >
    {/* Cantos decorativos mantidos do design */}
    {(['tl','tr','bl','br'] as const).map((pos) => (
      <div
        key={pos}
        className={`absolute z-20 pointer-events-none ${pos.includes('t') ? 'top-0' : 'bottom-0'} ${pos.includes('l') ? 'left-0' : 'right-0'} w-14 h-14`}
        style={{
          borderTop:    pos.includes('t') ? `2px solid ${t.ph3dCornerA}` : undefined,
          borderBottom: pos.includes('b') ? `2px solid ${t.ph3dCornerB}` : undefined,
          borderLeft:   pos.includes('l') ? `2px solid ${pos.includes('t') ? t.ph3dCornerA : t.ph3dCornerB}` : undefined,
          borderRight:  pos.includes('r') ? `2px solid ${pos.includes('t') ? t.ph3dCornerA : t.ph3dCornerB}` : undefined,
          borderRadius: pos === 'tl' ? '1.5rem 0 0 0' : pos === 'tr' ? '0 1.5rem 0 0' : pos === 'bl' ? '0 0 0 1.5rem' : '0 0 1.5rem 0',
        }}
      />
    ))}

    {/* O MOTOR 3D DA COZINHA */}
    <div className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [6, 4, 8], fov: 45 }}> 
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.5}>
            <CozinhaEcoquintal position={[0, 0, 0]} />
          </Stage>
        </Suspense>

        <OrbitControls 
          enableZoom={true} 
          autoRotate={true}         
          autoRotateSpeed={0.5} // Rotação bem suave para o ecrã inicial
          maxPolarAngle={Math.PI / 2.1} 
        />
      </Canvas>
    </div>

    {/* Partículas flutuantes (atrás do modelo 3D) */}
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 rounded-full z-0"
        style={{
          background: i % 2 === 0 ? BLUE : GREEN,
          left: `${12 + i * 14}%`,
          top: `${18 + (i % 3) * 22}%`,
          opacity: isDark ? 0.6 : 0.35,
        }}
        animate={{ y: [-5, 5, -5], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
      />
    ))}
  </div>
</motion.div>


          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          METRICS STRIP
      ════════════════════════════════════════════════════════════════════ */}
      <section className="py-10 px-6 lg:px-12">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {metrics.map((m, i) => (
              <motion.div
                key={m.value}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div
                  className="p-7 rounded-2xl text-center transition-all duration-300 cursor-default"
                  style={{
                    background: t.metricsBg,
                    border: `1px solid ${t.metricsBorder(m.color)}`,
                    backdropFilter: isDark ? t.blur : 'none',
                    WebkitBackdropFilter: isDark ? t.blur : 'none',
                    boxShadow: t.cardShadow,
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.boxShadow = isDark ? `0 0 28px ${m.glowDark}, ${t.cardShadow}` : `0 6px 24px ${m.glowLight}`;
                    el.style.borderColor = `${m.color}55`;
                    el.style.transform = 'scale(1.03)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.boxShadow = t.cardShadow;
                    el.style.borderColor = t.metricsBorder(m.color);
                    el.style.transform = 'scale(1)';
                  }}
                >
                  <div
                    className="font-black mb-1 relative inline-block"
                    style={{ fontSize: '2.75rem', lineHeight: 1, color: m.color, fontFamily: "'Poppins', sans-serif" }}
                  >
                    {m.value}
                    {/* Indicador de referência bibliográfica */}
                    <span 
                      className="absolute -top-1 -right-6 text-sm font-medium opacity-60"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {m.ref}
                    </span>
                  </div>
                  <div className="text-sm mb-0.5" style={{ color: t.text, fontFamily: "'Inter', sans-serif" }}>{m.label}</div>
                  <div className="text-xs" style={{ color: t.textSubtle, fontFamily: "'Inter', sans-serif" }}>{m.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          TUTORIAL — COMO MONTAR
      ════════════════════════════════════════════════════════════════════ */}
      <section id="tutorial" className="py-24 px-6 lg:px-12">
        <div className="container mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="inline-block px-4 py-1 rounded-full text-xs tracking-widest uppercase mb-5"
              style={{ background: t.badgeBlueBg, color: t.badgeBlueColor, border: `1px solid ${t.badgeBlueBorder}`, fontFamily: "'Inter', sans-serif" }}
            >
              Passo a Passo
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: "'Poppins', sans-serif", color: t.text }}>
              Como Montar o Sistema
            </h2>
            <p style={{ color: t.textMuted, fontFamily: "'Inter', sans-serif" }}>
              Tutorial técnico detalhado em três etapas fundamentais
            </p>
          </motion.div>

          {/* Two columns: Timeline + 3D Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 max-w-6xl mx-auto items-start">

            {/* ── Left: Vertical Timeline ── */}
            <div className="relative">
              {/* Gradient line */}
              <div
                className="absolute left-8 top-6 bottom-6 w-px hidden sm:block"
                style={{ background: t.timelineLine, transition: 'background 0.35s ease' }}
              />

              <div className="space-y-5">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, x: -28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: i * 0.14 }}
                  >
                    <div
                      className="relative sm:pl-20 p-6 sm:p-7 rounded-2xl transition-all duration-300"
                      style={glassCard(t)}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLDivElement;
                        el.style.borderColor = `${step.color}50`;
                        el.style.boxShadow = isDark ? `0 0 24px ${step.glowDark}, ${t.cardShadow}` : t.cardShadowHover('');
                        el.style.transform = 'scale(1.01)';
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLDivElement;
                        el.style.borderColor = t.cardBorder;
                        el.style.boxShadow = t.cardShadow;
                        el.style.transform = 'scale(1)';
                      }}
                    >
                      {/* Timeline dot */}
                      <div
                        className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hidden sm:flex items-center justify-center z-10"
                        style={{ background: step.color, boxShadow: isDark ? `0 0 12px ${step.glowDark}` : 'none' }}
                      >
                        <div className="w-2 h-2 rounded-full" style={{ background: isDark ? '#070E0A' : '#fff' }} />
                      </div>

                      <div className="flex items-start gap-4">
                        <div
                          className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ background: `${step.color}16`, border: `1px solid ${step.color}30` }}
                        >
                          <div style={{ color: step.color }}>{step.icon}</div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs tracking-widest mb-1.5" style={{ color: step.color, fontFamily: "'Inter', sans-serif" }}>
                            ETAPA {step.num}
                          </div>
                          <h3 className="font-black text-xl mb-2" style={{ fontFamily: "'Poppins', sans-serif", color: t.text }}>
                            {step.title}
                          </h3>
                          <p className="text-sm leading-relaxed mb-3" style={{ color: t.textMuted, fontFamily: "'Inter', sans-serif" }}>
                            {step.desc}
                          </p>
                          <div
                            className="text-xs pt-3"
                            style={{
                              color: `${step.color}CC`,
                              borderTop: `1px solid ${t.divider}`,
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            {step.detail}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Connector arrow */}
                    {i < steps.length - 1 && (
                      <div className="flex pl-6 sm:pl-8 py-1.5 opacity-25">
                        <ArrowDown size={15} color={step.color} />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* ── Right: 3D Filter Placeholder ── */}
            <motion.div
              className="relative lg:sticky lg:top-24"
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {isDark && (
                <div
                  className="absolute inset-0 rounded-3xl blur-3xl opacity-14 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at 50% 30%, ${GREEN} 0%, transparent 65%)` }}
                />
              )}

              <div
                className="relative w-full min-h-[500px] rounded-3xl overflow-hidden"
                style={{
                  background: isDark
                    ? 'linear-gradient(160deg, rgba(122,154,62,0.07) 0%, rgba(91,154,184,0.04) 50%, rgba(255,255,255,0.02) 100%)'
                    : 'linear-gradient(160deg, rgba(92,138,46,0.05) 0%, rgba(74,122,148,0.03) 50%, rgba(255,255,255,0.6) 100%)',
                  border: `1px solid ${isDark ? 'rgba(122,154,62,0.20)' : 'rgba(92,138,46,0.22)'}`,
                  backdropFilter: isDark ? t.blur : 'none',
                  WebkitBackdropFilter: isDark ? t.blur : 'none',
                  boxShadow: isDark ? 'inset 0 1px 0 rgba(255,255,255,0.05), 0 24px 60px rgba(0,0,0,0.4)' : '0 4px 32px rgba(0,0,0,0.07)',
                }}
              >
                {/* Cantos decorativos */}
                <div className="absolute top-0 left-0 w-14 h-14 border-t-2 border-l-2 rounded-tl-3xl pointer-events-none z-20" style={{ borderColor: `${GREEN}40` }} />
                <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 rounded-tr-3xl pointer-events-none z-20" style={{ borderColor: `${GREEN}40` }} />
                <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 rounded-bl-3xl pointer-events-none z-20" style={{ borderColor: `${BLUE}30` }} />
                <div className="absolute bottom-0 right-0 w-14 h-14 border-b-2 border-r-2 rounded-br-3xl pointer-events-none z-20" style={{ borderColor: `${BLUE}30` }} />

                {/* O MOTOR 3D DO SISTEMA CORTADO */}
                <div className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing">
                  <Canvas camera={{ position: [3, 2, 4], fov: 45 }}>
                    <ambientLight intensity={0.8} />
                    <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
                    <Suspense fallback={null}>
                      <Stage environment="city" intensity={0.6}>
                        <FiltroCorte position={[0, 0, 0]} />
                      </Stage>
                    </Suspense>

                    <OrbitControls 
                      enableZoom={true} 
                      autoRotate={true} 
                      autoRotateSpeed={1.2} // Gira um pouco mais rápido para revelar o interior dinamicamente
                      maxPolarAngle={Math.PI / 1.8} 
                    />
                  </Canvas>
                </div>

                {/* Etiquetas do Design (Flutuam sobre o 3D) */}
                {[
                  { label: 'Areia Fina', color: GREEN,  top: '28%' },
                  { label: 'Tela Nylon', color: BLUE,   top: '48%' },
                  { label: 'Brita',      color: GOLD,   top: '68%' },
                ].map((tag) => (
                  <div
                    key={tag.label}
                    className="absolute right-7 text-xs px-2.5 py-1 rounded-full z-20 pointer-events-none"
                    style={{
                      top: tag.top,
                      color: tag.color,
                      background: `${tag.color}12`,
                      border: `1px solid ${tag.color}28`,
                      fontFamily: "'Inter', sans-serif",
                      backdropFilter: 'blur(4px)'
                    }}
                  >
                    {tag.label}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          GUIA DE SOBREVIVÊNCIA
      ════════════════════════════════════════════════════════════════════ */}
      <section id="guia" className="py-24 px-6 lg:px-12">
        <div className="container mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="inline-block px-4 py-1 rounded-full text-xs tracking-widest uppercase mb-5"
              style={{ background: t.badgeGreenBg, color: t.badgeGreenColor, border: `1px solid ${t.badgeGreenBorder}`, fontFamily: "'Inter', sans-serif" }}
            >
              Produtos do Banho
            </div>
            <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: "'Poppins', sans-serif", color: t.text }}>
              Guia de Sobrevivência
            </h2>
            <p style={{ color: t.textMuted, fontFamily: "'Inter', sans-serif" }}>
              O que pode e não pode usar durante o banho
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">

            {/* ✓ Produtos Seguros */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="h-full p-10 rounded-3xl transition-all duration-400"
                style={{
                  background: t.safeCardBg,
                  border: `1px solid ${t.safeCardBorder}`,
                  backdropFilter: isDark ? t.blur : 'none',
                  WebkitBackdropFilter: isDark ? t.blur : 'none',
                  boxShadow: t.cardShadow,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = t.safeCardBorderH;
                  el.style.boxShadow = isDark ? `${t.safeCardGlow}, ${t.cardShadow}` : t.safeCardGlow;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = t.safeCardBorder;
                  el.style.boxShadow = t.cardShadow;
                }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: t.safeIconBg, boxShadow: t.safeIconGlow }}
                  >
                    <CheckCircle className="w-9 h-9 text-white" />
                  </div>
                  <h3 className="text-3xl font-black" style={{ fontFamily: "'Poppins', sans-serif", color: t.safeTitle }}>
                    Produtos Seguros
                  </h3>
                </div>

                <ul className="space-y-3">
                  {safeProducts.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200"
                      style={{ background: t.safeItemBg, border: `1px solid ${t.safeItemBorder}` }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLLIElement;
                        el.style.background = t.safeItemBgH;
                        el.style.borderColor = t.safeItemBorderH;
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLLIElement;
                        el.style.background = t.safeItemBg;
                        el.style.borderColor = t.safeItemBorder;
                      }}
                    >
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ background: t.safeDot, boxShadow: t.safeDotGlow }}
                      />
                      <span style={{ color: t.text, fontFamily: "'Inter', sans-serif" }} className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* ✗ Produtos Proibidos */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="h-full p-10 rounded-3xl transition-all duration-400"
                style={{
                  background: t.warnCardBg,
                  border: `1px solid ${t.warnCardBorder}`,
                  backdropFilter: isDark ? t.blur : 'none',
                  WebkitBackdropFilter: isDark ? t.blur : 'none',
                  boxShadow: t.cardShadow,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = t.warnCardBorderH;
                  el.style.boxShadow = isDark ? `${t.warnCardGlow}, ${t.cardShadow}` : t.warnCardGlow;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = t.warnCardBorder;
                  el.style.boxShadow = t.cardShadow;
                }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: t.warnIconBg, boxShadow: t.warnIconGlow }}
                  >
                    <XCircle className="w-9 h-9 text-white" />
                  </div>
                  <h3 className="text-3xl font-black" style={{ fontFamily: "'Poppins', sans-serif", color: t.warnTitle }}>
                    Produtos Proibidos
                  </h3>
                </div>

                <ul className="space-y-3 mb-6">
                  {warnProducts.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200"
                      style={{ background: t.warnItemBg, border: `1px solid ${t.warnItemBorder}` }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLLIElement;
                        el.style.background = t.warnItemBgH;
                        el.style.borderColor = t.warnItemBorderH;
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLLIElement;
                        el.style.background = t.warnItemBg;
                        el.style.borderColor = t.warnItemBorder;
                      }}
                    >
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ background: t.warnDot }}
                      />
                      <span style={{ color: t.text, fontFamily: "'Inter', sans-serif" }} className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className="p-5 rounded-xl"
                  style={{ background: t.warnNoteBg, borderLeft: t.warnNoteL }}
                >
                  <p className="text-sm leading-relaxed" style={{ color: t.textMuted, fontFamily: "'Inter', sans-serif" }}>
                    <strong style={{ color: t.warnNoteColor }}>Nota importante:</strong>{' '}
                    Em dias de faxina pesada, o desvio deve ser fechado.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* ════════════════════════════════════════════════════════════════════
          EMBASAMENTO TÉCNICO E REFERÊNCIAS
      ════════════════════════════════════════════════════════════════════ */}
      <section 
        className="py-12 px-6 lg:px-12" 
        style={{ 
          borderTop: `1px solid ${t.divider}`,
          background: isDark ? 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.01))' : 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.01))'
        }}
      >
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            
            <div className="md:w-1/3">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: t.text, fontFamily: "'Inter', sans-serif" }}>
                Embasamento Técnico
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: t.textMuted, fontFamily: "'Inter', sans-serif" }}>
                Os dados apresentados nesta plataforma não são estimativas genéricas. Eles estão fundamentados em literaturas basilares da engenharia ambiental e relatórios oficiais de saneamento do Brasil.
              </p>
            </div>

            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                {
                  id: '1',
                  text: 'O cálculo de desperdício domiciliar e a média de água recuperada baseiam-se nas métricas de consumo do chuveiro e pias residenciais estipuladas pela SABESP (2024).',
                },
                {
                  id: '2',
                  text: 'A viabilidade financeira (custo do filtro físico vs. Mini-ETEs comerciais) tem como base os estudos de economia e uso racional da água do engenheiro Plínio Tomaz (2001).',
                },
                {
                  id: '3',
                  text: 'A segurança sanitária do tratamento simplificado e o conceito de ciclo fechado atendem às diretrizes do Manual de Conservação e Reúso da Água da Agência Nacional de Águas (ANA, 2019).',
                }
              ].map((ref) => (
                <div key={ref.id} className="flex gap-3">
                  <span className="text-xs" style={{ color: t.accentBlue, fontWeight: 'bold', fontFamily: "'Inter', sans-serif" }}>
                    [{ref.id}]
                  </span>
                  <p className="text-xs leading-relaxed" style={{ color: t.textSubtle, fontFamily: "'Inter', sans-serif" }}>
                    {ref.text}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════════════════════════════ */}
      <footer
        className="mt-16 py-20 overflow-hidden relative"
        style={{
          borderTop: `1px solid ${t.footerBorder}`,
          background: t.footerBg,
          transition: 'background 0.35s ease, border-color 0.35s ease',
        }}
      >
        {/* CSS injetado direto no componente para a animação do carrossel funcionar sem mexer no tailwind.config */}
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 35s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="container mx-auto px-6 lg:px-16 mb-16">
          <div className="flex flex-col items-center text-center space-y-8">
            
            {/* Logo */}
            <div className="flex items-center gap-5">
              <div className="h-px w-16 opacity-50" style={{ background: `linear-gradient(to right, transparent, ${BLUE})` }} />
              <img
                src={logoImg}
                alt="EcoQuintal"
                className="h-30 w-auto object-contain"
                style={{ opacity: isDark ? 0.9 : 0.85, filter: isDark ? 'brightness(1.05)' : 'none' }}
              />
              <div className="h-px w-16 opacity-50" style={{ background: `linear-gradient(to left, transparent, ${GREEN})` }} />
            </div>

            <div className="opacity-30">
              <EcoQuintalLogo variant="mark" height={28} />
            </div>

            <p className="text-sm max-w-md leading-relaxed" style={{ color: t.textMuted, fontFamily: "'Inter', sans-serif" }}>
              Projeto Interprofissional — Sistemas de Informação &amp; Administração
            </p>

            {/* Destaque do Professor */}
            <div className="pt-8 w-full max-w-md flex flex-col items-center">
              <div 
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] tracking-widest uppercase mb-4"
                style={{ background: t.badgeGreenBg, color: t.badgeGreenColor, border: `1px solid ${t.badgeGreenBorder}` }}
              >
                Professor Orientador
              </div>
              
              {teatcher.map((prof, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl transition-all" style={{ background: t.cardBg, border: `1px solid ${t.cardBorder}` }}>
                  <div className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0" style={{ background: `${GREEN}22`, border: `1px solid ${GREEN}40` }}>
                    {prof.img ? (
                      <img src={prof.img} alt={prof.short} className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-bold text-lg" style={{ color: t.accentGreen, fontFamily: "'Poppins', sans-serif" }}>
                        {prof.short.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-lg" style={{ color: t.text, fontFamily: "'Poppins', sans-serif" }}>{prof.short}</h4>
                    <p className="text-xs" style={{ color: t.textSubtle, fontFamily: "'Inter', sans-serif" }}>{prof.full}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="w-28 h-px mt-4" style={{ background: t.divider }} />
          </div>
        </div>

        {/* Seção da Equipe com Carrossel Infinito */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <p className="text-xs uppercase tracking-widest" style={{ color: isDark ? 'rgba(91,154,184,0.45)' : 'rgba(74,122,148,0.50)', fontFamily: "'Inter', sans-serif" }}>
              Equipe Desenvolvedora
            </p>
            <p className="text-sm mt-1 font-medium" style={{ color: t.accentBlue, fontFamily: "'Inter', sans-serif" }}>
              {teamMembers.length} Integrantes
            </p>
          </div>

          {/* Wrapper do Marquee com fade nas bordas */}
          <div 
            className="relative flex overflow-hidden w-full py-4"
            style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)', maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
          >
            {/* Duplicamos o array de membros para criar a ilusão de rolagem infinita sem cortes.
              A animação translada -50%, o que equivale exatamente a uma lista inteira.
            */}
            <div className="flex gap-6 w-max animate-marquee cursor-default">
              {[...teamMembers, ...teamMembers].map((member, idx) => (
                <div 
                  key={`${member.short}-${idx}`}
                  className="flex items-center gap-3 p-3 rounded-2xl transition-all duration-300 w-64 flex-shrink-0"
                  style={{ background: t.cardBg, border: `1px solid ${t.cardBorder}` }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = t.cardBorderHover;
                    el.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = t.cardBorder;
                    el.style.transform = 'translateY(0)';
                  }}
                >
                  {/* Avatar */}
                  <div 
                    className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0"
                    style={{ background: `${BLUE}15`, border: `1px solid ${BLUE}30` }}
                  >
                    {member.img ? (
                      <img src={member.img} alt={member.short} className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-bold text-sm tracking-wide" style={{ color: t.accentBlue, fontFamily: "'Poppins', sans-serif" }}>
                        {/* Pega as iniciais. Ex: "Carlos Henrique" -> "CH" */}
                        {member.short.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  
                  {/* Textos */}
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-bold truncate" style={{ color: t.text, fontFamily: "'Inter', sans-serif" }}>
                      {member.short}
                    </p>
                    <p className="text-[10px] truncate" style={{ color: t.textSubtle, fontFamily: "'Inter', sans-serif" }}>
                      {member.full}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="container mx-auto px-6 mt-16 text-center">
          <p className="text-xs" style={{ color: t.textSubtle, fontFamily: "'Inter', sans-serif" }}>
            © 2026 EcoQuintal · Tecnologia Verde para o Futuro Sustentável
          </p>
        </div>
      </footer>
    </div>
  );
}