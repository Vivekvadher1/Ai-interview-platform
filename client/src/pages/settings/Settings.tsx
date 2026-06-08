import { useState } from "react";
import { motion } from "framer-motion";
import { showSuccessToast } from "../../utils/toast";
import { SettingStyles } from "../../styles/SettingStyles";


const SettingsPage = () => {
  // State handles for active customizable parameters
  const [editorTheme, setEditorTheme] = useState("vs-dark");
  const [fontSize, setFontSize] = useState("14");
  const [tabSize, setTabSize] = useState("2");
  const [vimMode, setVimMode] = useState(false);

  const handleSave = () => {
    localStorage.setItem("editorTheme", editorTheme);
    localStorage.setItem("fontSize", fontSize);
    localStorage.setItem("tabSize", tabSize);
    localStorage.setItem("vimMode", JSON.stringify(vimMode));

    showSuccessToast("Configuration parameters updated successfully Matrix-wide! ⚙️");
  };

  return (
    <div className={SettingStyles.layoutWrapper}>
      {/* AMBIENT VISUAL BACKDROPS */}
      <div className={SettingStyles.glowLeft} />
      <div className={SettingStyles.glowRight} />

      {/* HEADER ROOT SEGMENT */}
      <div className="max-w-5xl mx-auto mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">System Control Panel</h1>
        <p className="text-xs text-slate-500 mt-1">Configure your workspace pipeline, compiler options, and diagnostic profiles.</p>
      </div>

      <div className={SettingStyles.container}>
        {/* SIDEBAR NAVIGATION CONTROL */}
        <div className={SettingStyles.sidebar}>
          <button className={SettingStyles.tabButton}>
            <span>IDE Workspace</span>
          </button>
        </div>

        {/* WORKSPACE PRESETS CORE CARD */}
        <div className={SettingStyles.glassCard}>
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className={SettingStyles.sectionTitle}>IDE Terminal Presets</span>

            {/* Split Form Controls Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className={SettingStyles.inputGroup}>
                <label className={SettingStyles.label}>Editor Theme Colorway</label>
                <select
                  value={editorTheme}
                  onChange={(e) => setEditorTheme(e.target.value)}
                  className={SettingStyles.select}
                >
                  <option value="vs-dark">VS Code Modern Dark</option>
                  <option value="dracula">Dracula Premium Cyber</option>
                  <option value="one-dark">One Dark Pro</option>
                </select>
              </div>

              <div className={SettingStyles.inputGroup}>
                <label className={SettingStyles.label}>Terminal Font Dimension</label>
                <select
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                  className={SettingStyles.select}
                >
                  <option value="12">12px — Compact Console</option>
                  <option value="14">14px — Standard Matrix</option>
                  <option value="16">16px — High Visibility</option>
                </select>
              </div>
            </div>

            {/* Indentation Configuration Field */}
            <div className={SettingStyles.inputGroup}>
              <label className={SettingStyles.label}>Tab Indentation Size</label>
              <select
                value={tabSize}
                onChange={(e) => setTabSize(e.target.value)}
                className={SettingStyles.select}
              >
                <option value="2">2 Spaces (Standard web)</option>
                <option value="4">4 Spaces (Standard Python/Systems)</option>
              </select>
            </div>

            {/* Modal Input Checkbox Card */}
            <div className={SettingStyles.toggleContainer}>
              <div>
                <h4 className="text-sm font-bold text-slate-200">Enable Keybinding Simulation (Vim Mode)</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Simulate terminal modal controls for keyboard-only efficiency protocols.</p>
              </div>
              <input
                type="checkbox"
                checked={vimMode}
                onChange={(e) => setVimMode(e.target.checked)}
                className="w-4 h-4 accent-violet-500 cursor-pointer rounded bg-slate-900 border-white/10"
              />
            </div>
          </motion.div>

          {/* GLOBAL SAVE ACTION BLOCK */}
          <div className="flex justify-end pt-4 mt-6 border-t border-white/[0.04]">
            <button onClick={handleSave} className={SettingStyles.btnPrimary}>
              Commit Configurations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;