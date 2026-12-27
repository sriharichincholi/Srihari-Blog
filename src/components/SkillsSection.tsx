import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GitMerge,
  GraduationCap,
  Sparkles,
  Calendar,
  MapPin,
  X
} from 'lucide-react';
import SkillsAdvancementTree from './Skills';

export interface SkillsSectionProps {
  darkMode: boolean;
  onSelectProject?: (slug: string) => void;
  className?: string;
}

export type ModalType = 'skills' | 'education' | null;

export const SkillsSection: React.FC<SkillsSectionProps> = ({ darkMode, onSelectProject, className = '' }) => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [animatingCard, setAnimatingCard] = useState<ModalType>(null);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
        setAnimatingCard(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCardClick = (type: ModalType) => {
    setAnimatingCard(type);
    // Smooth 3D spin and zoom transition, then expand into fullscreen overlay
    setTimeout(() => {
      setActiveModal(type);
      setAnimatingCard(null);
    }, 450);
  };

  return (
    <div className={`relative w-full ${className}`}>

      {/* SECTION 02 ENTRY INTERFACE: Two Large Interactive Side-by-Side Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">

        {/* CARD 1: VIEW SKILLS TREE */}
        <motion.div
          animate={
            animatingCard === 'skills'
              ? { rotateY: 360, scale: 1.08, opacity: 0.9 }
              : { rotateY: 0, scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          whileHover={{ y: -4 }}
          onClick={() => handleCardClick('skills')}
          className={`group relative cursor-pointer rounded-2xl border p-6 sm:p-8 backdrop-blur-md overflow-hidden transition-all duration-300 ${
            darkMode
              ? 'border-purple-500/30 bg-gradient-to-b from-[#13091f]/90 via-[#0a0512]/90 to-black/95 hover:border-purple-400 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]'
              : 'border-violet-200 bg-gradient-to-b from-white via-violet-50/60 to-white hover:border-violet-400 hover:shadow-[0_0_30px_rgba(139,92,246,0.18)]'
          }`}
        >
          {/* Subtle Cyber Grid Background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-30 transition-opacity"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, ${darkMode ? 'rgba(168,85,247,0.3)' : 'rgba(139,92,246,0.25)'} 1px, transparent 0)`,
              backgroundSize: '20px 20px'
            }}
          />

          {/* Top Status */}
          <div className="flex items-center justify-between gap-2 mb-6">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase border ${
              darkMode ? 'bg-purple-950/70 border-purple-500/40 text-purple-300' : 'bg-violet-100 border-violet-300 text-violet-700'
            }`}>
              <Sparkles size={12} className={darkMode ? 'text-purple-400' : 'text-violet-500'} />
              <span>ACTIVE_MATRIX</span>
            </span>
            <span className={`text-[11px] font-mono ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>v2.4 // TELEMETRY</span>
          </div>

          {/* Central Glowing Diamond Icon on Hover */}
          <div className="flex justify-center my-6 py-2">
            <div className="relative">
              <div className={`w-20 h-20 rotate-45 rounded-lg border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                darkMode
                  ? 'border-purple-500/40 bg-purple-950/40 group-hover:border-purple-400 group-hover:bg-purple-900/60 group-hover:shadow-[0_0_35px_rgba(168,85,247,0.8)]'
                  : 'border-violet-300 bg-violet-100 group-hover:border-violet-500 group-hover:bg-violet-200 group-hover:shadow-[0_0_35px_rgba(139,92,246,0.35)]'
              }`}>
                <div className="-rotate-45 flex items-center justify-center">
                  <GitMerge size={32} className={`transition-transform duration-300 group-hover:scale-110 ${darkMode ? 'text-purple-300' : 'text-violet-600'}`} />
                </div>
              </div>
            </div>
          </div>

          {/* Card Meta Content */}
          <div className="text-center mt-4">
            <h3 className={`text-xl sm:text-2xl font-black font-mono mb-2 tracking-tight transition-colors ${
              darkMode ? 'text-white group-hover:text-purple-200' : 'text-gray-900 group-hover:text-violet-700'
            }`}>
              VIEW SKILLS TREE
            </h3>
            <p className={`font-tiny5 text-lg leading-relaxed max-w-sm mx-auto ${darkMode ? 'text-purple-300/90' : 'text-violet-700/80'}`}>
              Open the interactive WWM Advancement Tree. Explore foundational syntaxes, side quests, and production engines.
            </p>
          </div>

          {/* Bottom Action Trigger */}
          <div className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-mono transition-colors ${
            darkMode ? 'border-purple-900/40 text-purple-300 group-hover:text-purple-200' : 'border-violet-200 text-violet-600 group-hover:text-violet-700'
          }`}>
            <span>ENTER FULLSCREEN TREE</span>
            <span className="font-bold tracking-wider group-hover:translate-x-1 transition-transform">
              LAUNCH [ SPACE / CLICK ] →
            </span>
          </div>
        </motion.div>

        {/* CARD 2: VIEW EDUCATION PATH */}
        <motion.div
          animate={
            animatingCard === 'education'
              ? { rotateY: 360, scale: 1.08, opacity: 0.9 }
              : { rotateY: 0, scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          whileHover={{ y: -4 }}
          onClick={() => handleCardClick('education')}
          className={`group relative cursor-pointer rounded-2xl border p-6 sm:p-8 backdrop-blur-md overflow-hidden transition-all duration-300 ${
            darkMode
              ? 'border-amber-500/30 bg-gradient-to-b from-[#1c1507]/90 via-[#0e0a03]/90 to-black/95 hover:border-amber-400 hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]'
              : 'border-amber-200 bg-gradient-to-b from-white via-amber-50/60 to-white hover:border-amber-400 hover:shadow-[0_0_30px_rgba(217,119,6,0.18)]'
          }`}
        >
          {/* Subtle Cyber Grid Background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-30 transition-opacity"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, ${darkMode ? 'rgba(245,158,11,0.3)' : 'rgba(217,119,6,0.25)'} 1px, transparent 0)`,
              backgroundSize: '20px 20px'
            }}
          />

          {/* Top Status */}
          <div className="flex items-center justify-between gap-2 mb-6">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase border ${
              darkMode ? 'bg-amber-950/70 border-amber-500/40 text-amber-300' : 'bg-amber-100 border-amber-300 text-amber-700'
            }`}>
              <Sparkles size={12} className={darkMode ? 'text-amber-400' : 'text-amber-500'} />
              <span>ACADEMIC_TRAJECTORY</span>
            </span>
            <span className={`text-[11px] font-mono ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>B.TECH // CS</span>
          </div>

          {/* Central Glowing Diamond Icon on Hover */}
          <div className="flex justify-center my-6 py-2">
            <div className="relative">
              <div className={`w-20 h-20 rotate-45 rounded-lg border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                darkMode
                  ? 'border-amber-500/40 bg-amber-950/40 group-hover:border-amber-400 group-hover:bg-amber-900/60 group-hover:shadow-[0_0_35px_rgba(245,158,11,0.8)]'
                  : 'border-amber-300 bg-amber-100 group-hover:border-amber-500 group-hover:bg-amber-200 group-hover:shadow-[0_0_35px_rgba(217,119,6,0.35)]'
              }`}>
                <div className="-rotate-45 flex items-center justify-center">
                  <GraduationCap size={32} className={`transition-transform duration-300 group-hover:scale-110 ${darkMode ? 'text-amber-300' : 'text-amber-600'}`} />
                </div>
              </div>
            </div>
          </div>

          {/* Card Meta Content */}
          <div className="text-center mt-4">
            <h3 className={`text-xl sm:text-2xl font-black font-mono mb-2 tracking-tight transition-colors ${
              darkMode ? 'text-white group-hover:text-amber-200' : 'text-gray-900 group-hover:text-amber-700'
            }`}>
              VIEW EDUCATION PATH
            </h3>
            <p className={`font-tiny5 text-lg leading-relaxed max-w-sm mx-auto ${darkMode ? 'text-amber-300/90' : 'text-amber-700/80'}`}>
              Inspect formal degree milestones, algorithms, systems engineering courseworks, and academic roots.
            </p>
          </div>

          {/* Bottom Action Trigger */}
          <div className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-mono transition-colors ${
            darkMode ? 'border-amber-900/40 text-amber-300 group-hover:text-amber-200' : 'border-amber-200 text-amber-600 group-hover:text-amber-700'
          }`}>
            <span>EXPAND ACADEMIC DOSSIER</span>
            <span className="font-bold tracking-wider group-hover:translate-x-1 transition-transform">
              EXPLORE MILESTONES →
            </span>
          </div>
        </motion.div>

      </div>

      {/* FULLSCREEN EXPANSIVE INTERACTIVE OVERLAY MODAL VIA PORTAL TO BODY */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {activeModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`fixed inset-0 z-[100] backdrop-blur-2xl flex flex-col overflow-hidden ${
                darkMode ? 'bg-black/95' : 'bg-white/95'
              }`}
            >
              {activeModal === 'skills' ? (
                <SkillsAdvancementTree
                  darkMode={darkMode}
                  onSelectProject={onSelectProject}
                  onClose={() => setActiveModal(null)}
                />
              ) : (
                <EducationTrajectoryModal darkMode={darkMode} onClose={() => setActiveModal(null)} />
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

    </div>
  );
};

// Education Path Modal Component
interface EducationTrajectoryModalProps {
  darkMode: boolean;
  onClose: () => void;
}

const EducationTrajectoryModal: React.FC<EducationTrajectoryModalProps> = ({ darkMode, onClose }) => {
  const panel = darkMode ? 'bg-black/75 border-gray-800' : 'bg-white border-gray-200 shadow-sm';
  const panelHover = darkMode ? 'hover:border-amber-500/30' : 'hover:border-amber-300';
  const heading = darkMode ? 'text-white' : 'text-gray-900';
  const subheading = darkMode ? 'text-gray-100' : 'text-gray-900';
  const body = darkMode ? 'text-emerald-300' : 'text-emerald-700';
  const bodyMuted = darkMode ? 'text-gray-300' : 'text-gray-600';
  const metaMuted = darkMode ? 'text-gray-400' : 'text-gray-500';
  const tagChip = darkMode ? 'border-gray-800 bg-gray-900/90 text-gray-300' : 'border-gray-200 bg-gray-100 text-gray-600';

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-8 select-none overflow-y-auto">
      {/* Background Accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #f59e0b 1px, transparent 0)',
          backgroundSize: '28px 28px'
        }}
      />

      {/* Top Header */}
      <div className={`relative z-10 flex items-center justify-between gap-4 pb-4 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg border ${darkMode ? 'border-amber-500/40 bg-amber-950/20' : 'border-amber-300 bg-amber-100'}`}>
            <GraduationCap size={20} className={darkMode ? 'text-amber-400' : 'text-amber-600'} />
          </div>
          <div>
            <div className={`text-xs font-mono font-bold uppercase tracking-widest ${metaMuted}`}>
              ACADEMIC DOSSIER // MILESTONES
            </div>
            <h2 className={`text-xl sm:text-2xl font-mono font-black ${darkMode ? 'text-amber-300' : 'text-amber-700'}`}>
              FORMAL EDUCATION & SYSTEMS FOUNDATION
            </h2>
          </div>
        </div>

        <button
          onClick={onClose}
          className={`p-2 rounded-lg border transition-colors cursor-pointer ${
            darkMode
              ? 'border-gray-800 bg-black/60 text-gray-400 hover:text-white hover:border-gray-600'
              : 'border-gray-200 bg-white text-gray-500 hover:text-gray-900 hover:border-gray-400'
          }`}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>
      </div>

      {/* Trajectory Timeline Cards (Reverse-Chronological Order) */}
      <div className="relative z-10 w-full max-w-4xl mx-auto my-auto py-8 space-y-6">

        {/* Milestone 1: CBIT, Hyderabad */}
        <div className={`rounded-xl border p-6 backdrop-blur ${panel} ${darkMode ? 'border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.15)]' : 'border-amber-300'}`}>
          <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-3 mb-4 ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
            <span className={`px-3 py-1 rounded font-mono text-xs font-bold border ${darkMode ? 'bg-amber-950/60 border-amber-500/40 text-amber-300' : 'bg-amber-100 border-amber-300 text-amber-700'}`}>
              UNDERGRADUATE DEGREE // B.E. IN IT
            </span>
            <div className={`flex items-center gap-4 text-xs font-mono ${metaMuted}`}>
              <span className={`flex items-center gap-1.5 ${darkMode ? 'text-amber-300' : 'text-amber-600'}`}>
                <Calendar size={13} className={darkMode ? 'text-amber-400' : 'text-amber-500'} />
                2026 — Present
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className={darkMode ? 'text-amber-400' : 'text-amber-500'} />
                Hyderabad, India
              </span>
            </div>
          </div>
          <h3 className={`text-xl font-bold font-mono mb-2 ${heading}`}>
            CBIT, Hyderabad
          </h3>
          <div className={`text-sm font-mono mb-3 font-semibold ${darkMode ? 'text-amber-400/90' : 'text-amber-600'}`}>
            B.E. in Information Technology
          </div>
          <p className={`font-tiny5 text-lg mb-4 leading-relaxed ${body}`}>
            Undergraduate engineering degree in Information Technology, focusing on low-latency systems, software architecture, data structures, and computer science fundamentals.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Software Architecture', 'Low-Latency Systems', 'Data Structures & Algorithms', 'Operating Systems', 'Database Systems', 'Computer Networks'].map(tag => (
              <span key={tag} className={`px-2.5 py-1 rounded border text-xs font-mono ${tagChip}`}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Milestone 2: Resonance Eduventures */}
        <div className={`rounded-xl border p-6 backdrop-blur transition-colors ${panel} ${panelHover}`}>
          <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-3 mb-4 ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
            <span className={`px-3 py-1 rounded font-mono text-xs font-bold border ${darkMode ? 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300' : 'bg-cyan-50 border-cyan-300 text-cyan-700'}`}>
              SENIOR SECONDARY // STEM / PCM
            </span>
            <div className={`flex items-center gap-4 text-xs font-mono ${metaMuted}`}>
              <span className={`flex items-center gap-1.5 ${darkMode ? 'text-cyan-300' : 'text-cyan-600'}`}>
                <Calendar size={13} className={darkMode ? 'text-cyan-400' : 'text-cyan-500'} />
                2024 — 2026
              </span>
            </div>
          </div>
          <h3 className={`text-lg font-bold font-mono mb-2 ${subheading}`}>
            Resonance Eduventures
          </h3>
          <div className={`text-sm font-mono mb-3 font-semibold ${darkMode ? 'text-cyan-400/90' : 'text-cyan-600'}`}>
            Senior Secondary (STEM / PCM)
          </div>
          <p className={`font-tiny5 text-base leading-relaxed mb-4 ${bodyMuted}`}>
            Advanced mathematics, analytical calculus, linear algebra foundations, physics, chemistry, and competitive exam preparation (JEE Main / EAPCET).
          </p>
          <div className="flex flex-wrap gap-2">
            {['Analytical Calculus', 'Linear Algebra Foundations', 'Physics & Chemistry', 'Competitive Problem Solving (JEE/EAPCET)'].map(tag => (
              <span key={tag} className={`px-2.5 py-1 rounded border text-xs font-mono ${tagChip}`}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Milestone 3: DAV Public School */}
        <div className={`rounded-xl border p-6 backdrop-blur transition-colors ${panel} ${darkMode ? 'hover:border-purple-500/30' : 'hover:border-violet-300'}`}>
          <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-3 mb-4 ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
            <span className={`px-3 py-1 rounded font-mono text-xs font-bold border ${darkMode ? 'bg-purple-950/60 border-purple-500/40 text-purple-300' : 'bg-violet-50 border-violet-300 text-violet-700'}`}>
              PRIMARY & SECONDARY SCHOOLING
            </span>
            <div className={`flex items-center gap-4 text-xs font-mono ${metaMuted}`}>
              <span className={`flex items-center gap-1.5 ${darkMode ? 'text-purple-300' : 'text-violet-600'}`}>
                <Calendar size={13} className={darkMode ? 'text-purple-400' : 'text-violet-500'} />
                2012 — 2024
              </span>
            </div>
          </div>
          <h3 className={`text-lg font-bold font-mono mb-2 ${subheading}`}>
            DAV Public School
          </h3>
          <div className={`text-sm font-mono mb-3 font-semibold ${darkMode ? 'text-purple-400/90' : 'text-violet-600'}`}>
            Primary & Secondary Schooling
          </div>
          <p className={`font-tiny5 text-base leading-relaxed mb-4 ${bodyMuted}`}>
            Foundational academic years, school-to-district level STEM Olympiad achievements, and early computer science exposure.
          </p>
          <div className="flex flex-wrap gap-2">
            {['STEM Olympiads', 'Foundational Mathematics', 'Early Computer Science Exposure'].map(tag => (
              <span key={tag} className={`px-2.5 py-1 rounded border text-xs font-mono ${tagChip}`}>
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className={`relative z-10 w-full pt-4 border-t flex justify-between items-center text-xs font-mono ${darkMode ? 'border-gray-800 text-gray-400' : 'border-gray-200 text-gray-500'}`}>
        <span>PRESS ESC OR CLICK CLOSE TO RETURN</span>
        <button
          onClick={onClose}
          className={`px-4 py-2 rounded-lg border cursor-pointer transition-colors ${
            darkMode ? 'border-gray-700 bg-gray-900 text-gray-200 hover:bg-gray-800' : 'border-gray-300 bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          BACK TO DASHBOARD
        </button>
      </div>
    </div>
  );
};

export default SkillsSection;
