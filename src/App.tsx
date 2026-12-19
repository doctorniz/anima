import { useState } from 'react';
import { TodayScreen } from './screens/Today';
import { TalkScreen } from './screens/Talk';
import { JournalScreen } from './screens/Journal';
import { PracticeScreen } from './screens/Practice';
import { StrengthsScreen } from './screens/Strengths';

export const TABS = [
  { id: 'today', label: 'Today' },
  { id: 'talk', label: 'Talk' },
  { id: 'journal', label: 'Journal' },
  { id: 'practice', label: 'Practice' },
  { id: 'strengths', label: 'Strengths' },
] as const;

export type TabId = (typeof TABS)[number]['id'];

export function App() {
  const [tab, setTab] = useState<TabId>('today');

  return (
    <div className="app">
      <header className="app-header">
        <h1>Anima</h1>
        <p className="tagline">A quiet space for reflection and practice. Stored on this device only.</p>
      </header>

      <nav className="tabs" aria-label="Sections">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === tab ? 'tab active' : 'tab'}
            aria-current={item.id === tab ? 'page' : undefined}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main className="content">
        {tab === 'today' && <TodayScreen />}
        {tab === 'talk' && <TalkScreen />}
        {tab === 'journal' && <JournalScreen />}
        {tab === 'practice' && <PracticeScreen />}
        {tab === 'strengths' && <StrengthsScreen />}
      </main>
    </div>
  );
}
