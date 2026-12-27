import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Palette,
  Terminal,
  X,
  Zap
} from 'lucide-react';
import {
  SKILL_NODES,
  MINOR_SUB_SKILLS,
  type SkillNode,
  type SkillTheme
} from './skillsData';

export interface SkillsAdvancementTreeProps {
  darkMode: boolean;
  onSelectProject?: (url: string) => void;
  onClose?: () => void;
}

export const SkillsAdvancementTree: React.FC<SkillsAdvancementTreeProps> = ({
  darkMode,
  onSelectProject,
  onClose,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('0');
  const [theme, setTheme] = useState<SkillTheme>('neon-purple');
  const [hoveredSubSkill, setHoveredSubSkill] = useState<string | null>(null);

  const selectedIndex = SKILL_NODES.findIndex(n => n.id === selectedNodeId);
  const selectedNode = SKILL_NODES[selectedIndex >= 0 ? selectedIndex : 0];

  const handleNext = () => {
    const nextIdx = (selectedIndex + 1) % SKILL_NODES.length;
    setSelectedNodeId(SKILL_NODES[nextIdx].id);
  };

  const handlePrev = () => {
    const prevIdx = (selectedIndex - 1 + SKILL_NODES.length) % SKILL_NODES.length;
    setSelectedNodeId(SKILL_NODES[prevIdx].id);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'neon-purple' ? 'wwm-gold' : 'neon-purple');
  };

  const isPurple = theme === 'neon-purple';

  // Base surface tokens that flip with the site's light/dark toggle.
  const surface = darkMode
    ? {
        pageBorder: 'border-gray-800/80',
        headerMuted: 'text-gray-400',
        chipBorder: 'border-gray-700',
        chipBg: 'bg-gray-900',
        chipText: 'text-gray-300',
        bgDot: 'opacity-15',
        panelBg: 'bg-black/80',
        panelBorderNeutral: 'border-gray-800',
        panelHeaderBorder: 'border-gray-800/80',
        heading: 'text-gray-100',
        body: 'text-gray-300',
        nodeIdle: 'border-gray-700 bg-black/70 text-gray-400',
        nodeIdleHover: 'hover:border-gray-400 hover:text-gray-200',
        connector: '#4b5563',
        closeBtn: 'border-gray-800 bg-black/60 text-gray-400 hover:text-white hover:border-gray-600',
        navBtn: 'border-gray-800 bg-gray-950/80 text-gray-300 hover:text-white hover:border-gray-500',
        subIcon: 'border-gray-800 bg-black/60 text-gray-400 hover:text-gray-200 hover:border-gray-600',
        tooltipBg: 'bg-black/95 border-gray-700 text-gray-200',
        descBox: 'bg-black/60 border-gray-800/80',
        statusPill: 'border-gray-700 bg-gray-900 text-gray-300',
        rootCategory: 'text-gray-500',
      }
    : {
        pageBorder: 'border-gray-200',
        headerMuted: 'text-gray-500',
        chipBorder: 'border-gray-300',
        chipBg: 'bg-gray-100',
        chipText: 'text-gray-600',
        bgDot: 'opacity-10',
        panelBg: 'bg-white/90',
        panelBorderNeutral: 'border-gray-200',
        panelHeaderBorder: 'border-gray-200',
        heading: 'text-gray-900',
        body: 'text-gray-600',
        nodeIdle: 'border-gray-300 bg-white/80 text-gray-500',
        nodeIdleHover: 'hover:border-gray-500 hover:text-gray-800',
        connector: '#9ca3af',
        closeBtn: 'border-gray-200 bg-white text-gray-500 hover:text-gray-900 hover:border-gray-400',
        navBtn: 'border-gray-200 bg-white text-gray-600 hover:text-gray-900 hover:border-gray-400',
        subIcon: 'border-gray-200 bg-white text-gray-500 hover:text-gray-800 hover:border-gray-400',
        tooltipBg: 'bg-white/95 border-gray-300 text-gray-800 shadow-lg',
        descBox: 'bg-gray-50 border-gray-200',
        statusPill: 'border-gray-300 bg-gray-100 text-gray-600',
        rootCategory: 'text-gray-400',
      };

  // Distinct Theme Aesthetics
  const themeStyles = isPurple
    ? {
        accent: darkMode ? 'text-purple-400' : 'text-violet-600',
        accentBg: darkMode ? 'bg-purple-500/10' : 'bg-violet-50',
        accentBorder: darkMode ? 'border-purple-500/40' : 'border-violet-300',
        glow: darkMode ? 'shadow-[0_0_20px_rgba(168,85,247,0.4)]' : 'shadow-[0_0_20px_rgba(139,92,246,0.25)]',
        activeDiamondBorder: darkMode ? 'border-purple-400' : 'border-violet-500',
        activeDiamondBg: darkMode ? 'bg-purple-950/80' : 'bg-violet-100',
        activeText: darkMode ? 'text-white' : 'text-violet-800',
        lineStroke: darkMode ? '#A855F7' : '#8B5CF6',
        badgeBg: darkMode ? 'bg-purple-950/60 border-purple-500/40 text-purple-300' : 'bg-violet-50 border-violet-300 text-violet-700',
        themeLabel: 'NIGHTLIGHT PURPLE',
        themeColor: darkMode ? '#A855F7' : '#8B5CF6',
        titleGradient: darkMode ? 'from-purple-400 via-fuchsia-300 to-indigo-300' : 'from-violet-600 via-fuchsia-600 to-indigo-600',
        toggleBtn: darkMode
          ? 'border-purple-500/50 bg-purple-950/40 text-purple-200 hover:border-purple-400 hover:bg-purple-900/50'
          : 'border-violet-300 bg-violet-50 text-violet-700 hover:border-violet-500 hover:bg-violet-100',
      }
    : {
        accent: darkMode ? 'text-amber-400' : 'text-amber-600',
        accentBg: darkMode ? 'bg-amber-500/10' : 'bg-amber-50',
        accentBorder: darkMode ? 'border-amber-500/40' : 'border-amber-300',
        glow: darkMode ? 'shadow-[0_0_20px_rgba(250,204,21,0.4)]' : 'shadow-[0_0_20px_rgba(217,119,6,0.25)]',
        activeDiamondBorder: darkMode ? 'border-yellow-400' : 'border-amber-500',
        activeDiamondBg: darkMode ? 'bg-yellow-950/80' : 'bg-amber-100',
        activeText: darkMode ? 'text-white' : 'text-amber-800',
        lineStroke: darkMode ? '#FACC15' : '#D97706',
        badgeBg: darkMode ? 'bg-yellow-950/60 border-yellow-500/40 text-yellow-300' : 'bg-amber-50 border-amber-300 text-amber-700',
        themeLabel: 'SUNSHINE GOLD',
        themeColor: darkMode ? '#FACC15' : '#D97706',
        titleGradient: darkMode ? 'from-yellow-400 via-amber-300 to-orange-400' : 'from-amber-600 via-orange-600 to-yellow-600',
        toggleBtn: darkMode
          ? 'border-yellow-500/50 bg-yellow-950/40 text-yellow-200 hover:border-yellow-400 hover:bg-yellow-900/50'
          : 'border-amber-300 bg-amber-50 text-amber-700 hover:border-amber-500 hover:bg-amber-100',
      };

  // Cyan "shipped project" accent, flipped for light mode.
  const blueGlow = darkMode
    ? {
        border: 'border-cyan-500/60',
        bg: 'bg-[#06121a]/95',
        glow: 'shadow-[0_0_24px_rgba(6,182,212,0.3)]',
        text: 'text-cyan-300',
      }
    : {
        border: 'border-cyan-400',
        bg: 'bg-cyan-50/95',
        glow: 'shadow-[0_0_24px_rgba(6,182,212,0.18)]',
        text: 'text-cyan-700',
      };

  const handleProjectClick = (url: string) => {
    if (onSelectProject) {
      onSelectProject(url);
    } else {
      window.location.hash = url;
    }
  };

  // Node helper
  const getNode = (id: string) => SKILL_NODES.find(n => n.id === id)!;

  return (
    <div className={`relative w-full h-full flex flex-col justify-between p-4 sm:p-6 md:p-8 select-none overflow-y-auto transition-colors duration-500 ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
      {/* Background Grid Pattern */}
      <div
        className={`absolute inset-0 pointer-events-none ${surface.bgDot}`}
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${themeStyles.themeColor} 1px, transparent 0)`,
          backgroundSize: '28px 28px'
        }}
      />

      {/* Top Header Bar */}
      <div className={`relative z-20 flex flex-wrap items-center justify-between gap-4 pb-4 border-b ${surface.pageBorder}`}>
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg border ${themeStyles.accentBorder} ${themeStyles.accentBg}`}>
            <Terminal size={18} className={themeStyles.accent} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`font-mono text-xs font-bold tracking-widest uppercase ${surface.headerMuted}`}>
                ADVANCEMENT TREE // MATRIX_VIEW
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-mono ${surface.chipBorder} ${surface.chipBg} ${surface.chipText}`}>
                NON-LOOPING ENGAGED
              </span>
            </div>
            <h2 className={`font-mono text-lg sm:text-xl font-black tracking-tight bg-gradient-to-r ${themeStyles.titleGradient} bg-clip-text text-transparent`}>
              SKILLS & SIDE-QUEST TOPOLOGY
            </h2>
          </div>
        </div>

        {/* Right side controls: Theme Toggle + Exit */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono text-xs font-semibold cursor-pointer transition-colors duration-300 ${themeStyles.toggleBtn}`}
            title="Switch aesthetic theme"
          >
            <Palette size={14} className={themeStyles.accent} />
            <span>THEME: {themeStyles.themeLabel}</span>
            <motion.span
              layout
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: themeStyles.themeColor, boxShadow: `0 0 8px ${themeStyles.themeColor}` }}
            />
          </motion.button>

          {onClose && (
            <motion.button
              whileHover={{ scale: 1.08, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${surface.closeBtn}`}
              aria-label="Close overlay"
              title="Close Fullscreen (Esc)"
            >
              <X size={18} />
            </motion.button>
          )}
        </div>
      </div>

      {/* Center Interactive Tree Area: fluid, wraps and re-flows at every width */}
      <div className="relative z-10 w-full my-auto py-8 flex flex-col items-center">

        <motion.div layout className="w-full max-w-5xl mx-auto flex flex-wrap items-start justify-center gap-x-6 gap-y-10 px-2">

          {/* ROOT NODE: Pill shaped "Rookie Programmer" */}
          <motion.div layout className="flex flex-col items-center pt-8">
            <motion.button
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: 1,
                scale: selectedNodeId === '0' ? [1, 1.04, 1] : 1,
              }}
              transition={selectedNodeId === '0'
                ? { scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }, default: { type: 'spring', stiffness: 260, damping: 20 } }
                : { type: 'spring', stiffness: 260, damping: 20 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedNodeId('0')}
              className={`px-5 py-4 rounded-3xl border-2 cursor-pointer font-mono font-bold text-sm tracking-wide text-center min-w-[130px] transition-colors duration-200 ${
                selectedNodeId === '0'
                  ? `${themeStyles.activeDiamondBorder} ${themeStyles.activeDiamondBg} ${themeStyles.glow} ${themeStyles.activeText}`
                  : `${surface.nodeIdle} ${surface.nodeIdleHover}`
              }`}
            >
              <div className={`text-[10px] uppercase tracking-widest mb-0.5 ${surface.rootCategory}`}>[ ROOT ]</div>
              Rookie<br />Programmer
            </motion.button>
          </motion.div>

          {/* Horizontal Arrow to Node 1 */}
          <FluidArrow stroke={surface.connector} />

          {/* COLUMN 1: Node 1 -> Arrow Down -> SQ 1 -> Arrow Down -> SQ 1.5 */}
          <motion.div layout className="flex flex-col items-center w-[200px]">
            <DiamondNodeView
              darkMode={darkMode}
              node={getNode('1')}
              isSelected={selectedNodeId === '1'}
              onSelect={() => setSelectedNodeId('1')}
              themeStyles={themeStyles}
              surfaceNode={surface.nodeIdle}
              surfaceHover={surface.nodeIdleHover}
              badge="NODE 1"
            />

            <FluidArrow vertical stroke={surface.connector} />

            <DiamondNodeView
              darkMode={darkMode}
              node={getNode('sq-1')}
              isSelected={selectedNodeId === 'sq-1'}
              onSelect={() => setSelectedNodeId('sq-1')}
              themeStyles={themeStyles}
              surfaceNode={surface.nodeIdle}
              surfaceHover={surface.nodeIdleHover}
              badge="SQ 1"
            />

            <FluidArrow vertical stroke={surface.connector} />

            <HexagonNodeView
              darkMode={darkMode}
              node={getNode('sq-1.5')}
              isSelected={selectedNodeId === 'sq-1.5'}
              onSelect={() => setSelectedNodeId('sq-1.5')}
              badge="SQ 1.5"
            />
          </motion.div>

          <FluidArrow stroke={surface.connector} />

          {/* COLUMN 2: Node 2 -> Arrow Down -> SQ 2 */}
          <motion.div layout className="flex flex-col items-center w-[190px]">
            <DiamondNodeView
              darkMode={darkMode}
              node={getNode('2')}
              isSelected={selectedNodeId === '2'}
              onSelect={() => setSelectedNodeId('2')}
              themeStyles={themeStyles}
              surfaceNode={surface.nodeIdle}
              surfaceHover={surface.nodeIdleHover}
              badge="NODE 2"
            />

            <FluidArrow vertical stroke={surface.connector} />

            <DiamondNodeView
              darkMode={darkMode}
              node={getNode('sq-2')}
              isSelected={selectedNodeId === 'sq-2'}
              onSelect={() => setSelectedNodeId('sq-2')}
              themeStyles={themeStyles}
              surfaceNode={surface.nodeIdle}
              surfaceHover={surface.nodeIdleHover}
              badge="SQ 2"
            />
          </motion.div>

          <FluidArrow stroke={surface.connector} />

          {/* COLUMN 3: Node 3 -> Arrow Down -> SQ 3 */}
          <motion.div layout className="flex flex-col items-center w-[190px]">
            <DiamondNodeView
              darkMode={darkMode}
              node={getNode('3')}
              isSelected={selectedNodeId === '3'}
              onSelect={() => setSelectedNodeId('3')}
              themeStyles={themeStyles}
              surfaceNode={surface.nodeIdle}
              surfaceHover={surface.nodeIdleHover}
              badge="NODE 3"
            />

            <FluidArrow vertical stroke={surface.connector} />

            <DiamondNodeView
              darkMode={darkMode}
              node={getNode('sq-3')}
              isSelected={selectedNodeId === 'sq-3'}
              onSelect={() => setSelectedNodeId('sq-3')}
              themeStyles={themeStyles}
              surfaceNode={surface.nodeIdle}
              surfaceHover={surface.nodeIdleHover}
              badge="SQ 3"
            />
          </motion.div>

        </motion.div>

      </div>

      {/* Selected Node Details Popup Modal/Drawer inside Fullscreen */}
      <div className="relative z-20 w-full max-w-4xl mx-auto my-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className={`rounded-xl border p-4 sm:p-5 backdrop-blur-md relative overflow-hidden ${
              selectedNode.hasBlueGlow
                ? `${blueGlow.border} ${blueGlow.bg} ${blueGlow.glow}`
                : `${themeStyles.accentBorder} ${surface.panelBg} ${themeStyles.glow}`
            }`}
          >
            {/* Card Header Tag & Category */}
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 mb-3 ${surface.panelHeaderBorder}`}>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ${surface.statusPill}`}>
                  {selectedNode.id.startsWith('sq') ? selectedNode.id.toUpperCase() : `NODE_${selectedNode.id}`}
                </span>
                <span className={`font-mono text-xs uppercase tracking-wider ${surface.headerMuted}`}>
                  {selectedNode.category}
                </span>
              </div>

              {selectedNode.hasBlueGlow && (
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                  darkMode
                    ? 'text-cyan-300 bg-cyan-950/70 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.6)]'
                    : 'text-cyan-700 bg-cyan-50 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.25)]'
                }`}>
                  <Sparkles size={12} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                  <span>PRODUCTION SHIP</span>
                </span>
              )}
            </div>

            {/* Node Title */}
            <h3 className={`text-base sm:text-lg font-bold font-mono mb-2 tracking-tight ${surface.heading}`}>
              {selectedNode.label}
            </h3>

            {/* Active Description in Tiny5 Font */}
            <div className={`p-3.5 rounded-lg border mb-3 ${surface.descBox}`}>
              <p className={`font-tiny5 text-lg sm:text-xl leading-snug tracking-wide ${darkMode ? 'text-emerald-300' : 'text-emerald-700'}`}>
                {selectedNode.description}
              </p>
            </div>

            {/* Node 1 Highlighted Skills in Golden Yellow */}
            {selectedNode.highlightedSkills && (
              <div className="mb-3">
                <div className={`text-xs font-mono uppercase tracking-wider mb-2 flex items-center gap-1.5 ${darkMode ? 'text-amber-300/90' : 'text-amber-600'}`}>
                  <Sparkles size={13} className={darkMode ? 'text-amber-400' : 'text-amber-500'} />
                  <span>Highlighted Syntaxes & Tooling:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedNode.highlightedSkills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.06 }}
                      className={`px-2.5 py-1 rounded text-xs font-mono font-bold tracking-wide border cursor-default transition-shadow ${
                        darkMode
                          ? 'border-amber-400/60 bg-amber-950/50 text-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.3)] hover:shadow-[0_0_16px_rgba(251,191,36,0.8)] hover:border-amber-300 hover:text-amber-200'
                          : 'border-amber-300 bg-amber-50 text-amber-700 hover:shadow-[0_0_14px_rgba(217,119,6,0.3)] hover:border-amber-400'
                      }`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            )}

            {/* SQ 1.5 Patch Notes */}
            {selectedNode.patchNotes && (
              <div className="mb-3">
                <div className={`text-xs font-mono uppercase tracking-wider mb-2 flex items-center gap-1.5 ${darkMode ? 'text-cyan-300' : 'text-cyan-700'}`}>
                  <Zap size={13} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                  <span>Napier v2 Engine Patch Notes:</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {selectedNode.patchNotes.map((note, idx) => (
                    <div key={idx} className={`p-2 rounded border flex items-start gap-2 ${darkMode ? 'bg-black/50 border-cyan-900/60' : 'bg-cyan-50 border-cyan-200'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full mt-1 shrink-0 ${darkMode ? 'bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.8)]' : 'bg-cyan-500'}`} />
                      <span className={`font-tiny5 text-base ${darkMode ? 'text-cyan-100' : 'text-cyan-800'}`}>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project Link with Vibrant Blue Glow */}
            {selectedNode.projectLink && (
              <div className={`pt-2 flex items-center justify-between border-t ${surface.panelHeaderBorder}`}>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleProjectClick(selectedNode.projectLink!.url)}
                  className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors duration-300 border ${
                    darkMode
                      ? 'border-cyan-400 bg-cyan-950/90 text-cyan-200 shadow-[0_0_18px_rgba(6,182,212,0.6)] hover:bg-cyan-500 hover:text-black hover:shadow-[0_0_26px_rgba(6,182,212,0.95)]'
                      : 'border-cyan-500 bg-cyan-50 text-cyan-700 shadow-[0_0_14px_rgba(6,182,212,0.2)] hover:bg-cyan-500 hover:text-white hover:shadow-[0_0_22px_rgba(6,182,212,0.5)]'
                  }`}
                >
                  <ExternalLink size={14} className={darkMode ? 'text-cyan-300' : 'text-current'} />
                  <span>{selectedNode.projectLink.label}</span>
                  <span className="text-[10px] opacity-75 font-normal">[{selectedNode.projectLink.url}]</span>
                </motion.button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Control Bar */}
      <div className={`relative z-20 w-full pt-3 border-t flex flex-col sm:flex-row items-center justify-between gap-3 ${surface.pageBorder}`}>
        {/* Navigation Arrow: Previous (<-) */}
        <motion.button
          whileHover={{ scale: 1.05, x: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePrev}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border font-mono text-xs transition-colors cursor-pointer shrink-0 ${surface.navBtn}`}
          aria-label="Previous Diamond"
        >
          <ChevronLeft size={16} />
          <span>PREV NODE</span>
        </motion.button>

        {/* Middle: Small circular secondary icons showing minor sub-skills */}
        <div className="flex items-center justify-center gap-2.5 flex-wrap">
          {MINOR_SUB_SKILLS.map((sub) => {
            const Icon = sub.icon;
            const isHovered = hoveredSubSkill === sub.name;
            return (
              <div
                key={sub.name}
                className="relative group"
                onMouseEnter={() => setHoveredSubSkill(sub.name)}
                onMouseLeave={() => setHoveredSubSkill(null)}
              >
                <motion.div
                  whileHover={{ scale: 1.15, y: -2 }}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-200 cursor-help ${
                    isHovered
                      ? `${themeStyles.accentBorder} ${themeStyles.accentBg} ${themeStyles.accent}`
                      : surface.subIcon
                  }`}
                  title={`${sub.name}: ${sub.detail}`}
                >
                  <Icon size={14} />
                </motion.div>

                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 4, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded border text-[11px] font-mono whitespace-nowrap z-50 pointer-events-none ${surface.tooltipBg}`}
                    >
                      <span className={`font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>{sub.name}</span>: {sub.detail}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Navigation Arrow: Next (->) */}
        <motion.button
          whileHover={{ scale: 1.05, x: 2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border font-mono text-xs transition-colors cursor-pointer shrink-0 ${surface.navBtn}`}
          aria-label="Next Diamond"
        >
          <span>NEXT NODE</span>
          <ChevronRight size={16} />
        </motion.button>
      </div>
    </div>
  );
};

// A connecting line that gently draws itself in — reused for every node-to-node hop,
// and hidden on narrow screens where the tree wraps into a flowing column instead.
const FluidArrow: React.FC<{ vertical?: boolean; stroke: string }> = ({ vertical, stroke }) => {
  if (vertical) {
    return (
      <div className="py-2">
        <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
          <motion.path
            d="M 12 0 L 12 24 M 6 18 L 12 24 L 18 18"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </svg>
      </div>
    );
  }
  return (
    <div className="hidden lg:flex items-center pt-14 self-start">
      <svg width="40" height="24" viewBox="0 0 40 24" fill="none">
        <motion.path
          d="M 0 12 L 28 12 M 22 6 L 28 12 L 22 18"
          stroke={stroke}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </svg>
    </div>
  );
};

// Diamond Node View Component
interface DiamondNodeViewProps {
  darkMode: boolean;
  node: SkillNode;
  isSelected: boolean;
  onSelect: () => void;
  themeStyles: {
    accent: string;
    accentBg: string;
    accentBorder: string;
    glow: string;
    activeDiamondBorder: string;
    activeDiamondBg: string;
    activeText: string;
  };
  surfaceNode: string;
  surfaceHover: string;
  badge: string;
}

const DiamondNodeView: React.FC<DiamondNodeViewProps> = ({
  darkMode,
  node,
  isSelected,
  onSelect,
  themeStyles,
  surfaceNode,
  surfaceHover,
  badge,
}) => {
  const isBlueProject = node.hasBlueGlow;

  const idleClasses = isBlueProject
    ? darkMode
      ? 'border-cyan-500/70 bg-[#06151f] hover:border-cyan-300 hover:shadow-[0_0_12px_rgba(6,182,212,0.55)]'
      : 'border-cyan-400 bg-cyan-50 hover:border-cyan-500 hover:shadow-[0_0_12px_rgba(6,182,212,0.25)]'
    : `${surfaceNode} ${surfaceHover}`;

  const activeClasses = isBlueProject
    ? darkMode
      ? 'border-cyan-400 bg-cyan-950/90 shadow-[0_0_20px_rgba(6,182,212,0.85)]'
      : 'border-cyan-500 bg-cyan-100 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
    : `${themeStyles.activeDiamondBorder} ${themeStyles.activeDiamondBg} ${themeStyles.glow}`;

  return (
    <motion.button
      layout
      onClick={onSelect}
      whileHover={{ scale: 1.1, rotate: 2 }}
      whileTap={{ scale: 0.95 }}
      className="group flex flex-col items-center cursor-pointer transition-colors focus:outline-none w-full max-w-[170px]"
    >
      <div className="relative p-2 flex items-center justify-center">
        <motion.div
          layout
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{
            scale: isSelected ? [1.1, 1.16, 1.1] : 1,
            opacity: 1,
            rotate: 45,
          }}
          transition={isSelected
            ? { scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }, default: { type: 'spring', stiffness: 260, damping: 20 } }
            : { type: 'spring', stiffness: 260, damping: 20 }}
          className={`w-12 h-12 rounded-sm flex items-center justify-center border-2 ${
            isSelected ? activeClasses : idleClasses
          }`}
        >
          {/* Inner Counter-Rotated Core */}
          <div className="-rotate-45 flex items-center justify-center">
            <span
              className={`text-[10px] font-mono font-bold ${
                isSelected
                  ? isBlueProject ? (darkMode ? 'text-cyan-200' : 'text-cyan-700') : themeStyles.activeText
                  : isBlueProject ? (darkMode ? 'text-cyan-400' : 'text-cyan-600') : `${surfaceNode.split(' ').pop()} group-hover:text-current`
              }`}
            >
              {badge}
            </span>
          </div>
        </motion.div>
      </div>

      <span
        className={`mt-1 text-center font-mono text-[11px] leading-tight transition-colors line-clamp-2 px-1 ${
          isSelected
            ? isBlueProject ? (darkMode ? 'text-cyan-300 font-bold' : 'text-cyan-700 font-bold') : `${themeStyles.accent} font-bold`
            : isBlueProject
              ? (darkMode ? 'text-cyan-400/80 group-hover:text-cyan-200' : 'text-cyan-600/80 group-hover:text-cyan-700')
              : `${surfaceNode.split(' ').pop()} group-hover:text-current`
        }`}
      >
        {node.label}
      </span>
    </motion.button>
  );
};

// Hexagon Node View for SQ 1.5 (Napier Engine v2)
interface HexagonNodeViewProps {
  darkMode: boolean;
  node: SkillNode;
  isSelected: boolean;
  onSelect: () => void;
  badge: string;
}

const HexagonNodeView: React.FC<HexagonNodeViewProps> = ({
  darkMode,
  node,
  isSelected,
  onSelect,
  badge,
}) => {
  return (
    <motion.button
      layout
      onClick={onSelect}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="group flex flex-col items-center cursor-pointer transition-colors focus:outline-none w-full max-w-[170px]"
    >
      <div className="relative p-2 flex items-center justify-center">
        <motion.div
          layout
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{
            scale: isSelected ? [1.1, 1.16, 1.1] : 1,
            opacity: 1,
          }}
          transition={isSelected
            ? { scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }, default: { type: 'spring', stiffness: 260, damping: 20 } }
            : { type: 'spring', stiffness: 260, damping: 20 }}
          style={{
            clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
          }}
          className={`w-16 h-12 flex flex-col items-center justify-center border-2 ${
            isSelected
              ? darkMode
                ? 'border-cyan-400 bg-cyan-950/90 shadow-[0_0_22px_rgba(6,182,212,0.9)]'
                : 'border-cyan-500 bg-cyan-100 shadow-[0_0_22px_rgba(6,182,212,0.3)]'
              : darkMode
                ? 'border-cyan-500/70 bg-[#06151f] hover:border-cyan-300 hover:shadow-[0_0_14px_rgba(6,182,212,0.6)]'
                : 'border-cyan-400 bg-cyan-50 hover:border-cyan-500 hover:shadow-[0_0_14px_rgba(6,182,212,0.25)]'
          }`}
        >
          <span className={`text-[10px] font-mono font-bold ${darkMode ? 'text-cyan-300' : 'text-cyan-700'}`}>
            {badge}
          </span>
          <span className={`text-[9px] font-mono ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>
            HEXAGON
          </span>
        </motion.div>
      </div>

      <span
        className={`mt-1 text-center font-mono text-[11px] leading-tight transition-colors line-clamp-2 px-1 ${
          isSelected
            ? darkMode ? 'text-cyan-300 font-bold' : 'text-cyan-700 font-bold'
            : darkMode ? 'text-cyan-400/80 group-hover:text-cyan-200' : 'text-cyan-600/80 group-hover:text-cyan-700'
        }`}
      >
        {node.label}
      </span>
    </motion.button>
  );
};

export default SkillsAdvancementTree;
