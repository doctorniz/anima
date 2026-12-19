// Shown wherever a person might be writing about distress. Anima is a self-help
// companion, not a crisis service, so the notice always points to real help.

export function SafetyNotice() {
  return (
    <aside className="safety" role="note" aria-label="Getting help">
      <strong>Anima is not a crisis service.</strong>
      <p>
        If you are in danger or might hurt yourself, call your local emergency number now
        (112 across the EU, 911 in the US). For ongoing support, reach out to a doctor,
        therapist, or a local helpline.
      </p>
    </aside>
  );
}
