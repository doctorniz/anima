import { SafetyNotice } from '../components/SafetyNotice';

// Placeholder. No AI is connected in this scaffold, and none is needed for the
// rest of the app to work. Any future AI would be opt-in and default to on-device.
export function TalkScreen() {
  return (
    <section aria-labelledby="talk-heading">
      <h2 id="talk-heading">Talk</h2>
      <p className="badge">Planned: not yet built</p>
      <p>
        A supportive conversation space is planned for a later phase. For now, this tab only
        describes what it will do.
      </p>
      <ul>
        <li>Guided reflection questions that you can answer at your own pace.</li>
        <li>Help turning a hard moment into a small, concrete next step.</li>
        <li>Clear limits: Anima will not diagnose, treat, or replace a professional.</li>
      </ul>
      <p className="muted">
        Until this exists, the Journal tab gives you a free space to write things down.
      </p>
      <SafetyNotice />
    </section>
  );
}
