import { useState } from "react";
import { motion } from "framer-motion";
import { showSuccessToast } from "../../utils/toast";
import { SettingStyles } from "../../styles/SettingStyles";

const SettingsPage = () => {
  const [editorTheme, setEditorTheme] = useState(() => localStorage.getItem("editorTheme") || "vs-dark");
  const [fontSize, setFontSize] = useState(() => localStorage.getItem("fontSize") || "14");
  const [tabSize, setTabSize] = useState(() => localStorage.getItem("tabSize") || "2");
  const [vimMode, setVimMode] = useState(() => {
    const saved = localStorage.getItem("vimMode");
    return saved ? JSON.parse(saved) : false;
  });

  const handleSave = () => {
    localStorage.setItem("editorTheme", editorTheme);
    localStorage.setItem("fontSize", fontSize);
    localStorage.setItem("tabSize", tabSize);
    localStorage.setItem("vimMode", JSON.stringify(vimMode));
    showSuccessToast("Configuration parameters updated successfully Matrix-wide! ⚙️");
  };

  return (
    <div className={SettingStyles.layoutWrapper}>
      <div className={SettingStyles.glowLeft} />
      <div className={SettingStyles.glowRight} />

      {/* HEADER SECTION */}
      <div className={SettingStyles.headerSection}>
        <h1 className={SettingStyles.headerTitle}>System Control Panel</h1>
        <p className={SettingStyles.headerSubtitle}>Configure your workspace pipeline, compiler options, and diagnostic profiles.</p>
      </div>

      {/* VERTICAL 1-COLUMN STACK CONTAINER */}
      <div className={SettingStyles.container}>
        
        {/* ROW 1: TOP SIDEBAR TAB */}
        <div className={SettingStyles.sidebar}>
          <button className={SettingStyles.tabButton}>
            <span>IDE Workspace</span>
          </button>
        </div>

        {/* ROW 2: MAIN SETTINGS CONFIGURATION CARD */}
        <div className={SettingStyles.glassCard}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={SettingStyles.cardWrapper}
          >
            <span className={SettingStyles.sectionTitle}>IDE Terminal Presets</span>

            <div className={SettingStyles.formStack}>
              
              {/* Editor Theme Option */}
              <div className={SettingStyles.inputGroup}>
                <label className={SettingStyles.label}>Editor Theme Colorway</label>
                <div className={SettingStyles.selectContainer}>
                  <select
                    value={editorTheme}
                    onChange={(e) => setEditorTheme(e.target.value)}
                    className={SettingStyles.select}
                  >
                    <option value="vs-dark">VS Code Modern Dark</option>
                    <option value="dracula">Dracula Premium Cyber</option>
                    <option value="one-dark">One Dark Pro</option>
                  </select>
                  <div className={SettingStyles.selectChevron}>
                    <svg className={SettingStyles.selectChevronIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Font Dimension Option */}
              <div className={SettingStyles.inputGroup}>
                <label className={SettingStyles.label}>Terminal Font Dimension</label>
                <div className={SettingStyles.selectContainer}>
                  <select
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value)}
                    className={SettingStyles.select}
                  >
                    <option value="12">12px — Compact Console</option>
                    <option value="14">14px — Standard Matrix</option>
                    <option value="16">16px — High Visibility</option>
                  </select>
                  <div className={SettingStyles.selectChevron}>
                    <svg className={SettingStyles.selectChevronIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Tab Indentation Option */}
              <div className={SettingStyles.inputGroup}>
                <label className={SettingStyles.label}>Tab Indentation Size</label>
                <div className={SettingStyles.selectContainer}>
                  <select
                    value={tabSize}
                    onChange={(e) => setTabSize(e.target.value)}
                    className={SettingStyles.select}
                  >
                    <option value="2">2 Spaces (Standard web)</option>
                    <option value="4">4 Spaces (Standard Python/Systems)</option>
                  </select>
                  <div className={SettingStyles.selectChevron}>
                    <svg className={SettingStyles.selectChevronIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Keybinding Checkbox Row */}
              <div className={SettingStyles.toggleContainer}>
                <div className={SettingStyles.toggleTextContainer}>
                  <h4 className={SettingStyles.toggleHeading}>Enable Keybinding Simulation (Vim Mode)</h4>
                  <p className={SettingStyles.toggleDescription}>Simulate terminal modal controls for keyboard-only efficiency protocols.</p>
                </div>
                <input
                  type="checkbox"
                  checked={vimMode}
                  onChange={(e) => setVimMode(e.target.checked)}
                  className={SettingStyles.toggleCheckbox}
                />
              </div>

            </div>
          </motion.div>

          {/* ACTIONS ROW */}
          <div className={SettingStyles.actionsRow}>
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