'use client';

import { useWorkspaceLanguage } from './workspace-language';

export default function WorkspaceLanguageSwitcher() {
  const { language, setLanguage } = useWorkspaceLanguage();
  return <label className="workspace-language-switcher">
    <span className="sr-only">Workspace language</span>
    <select aria-label="Workspace language" value={language} onChange={(event) => setLanguage(event.target.value as 'en' | 'lg' | 'sw')}>
      <option value="en">English</option>
      <option value="lg">Luganda</option>
      <option value="sw">Kiswahili</option>
    </select>
  </label>;
}
