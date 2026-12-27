/** Tells visitors on every page that this business isn't real. */
export function ConceptBanner() {
  return (
    <p
      role="note"
      className="bg-mustard text-ink px-4 py-2 text-center text-sm leading-snug"
    >
      <strong className="font-bold">Concept project.</strong> Halfstep is a made-up coffee shop, built as a portfolio piece. Nothing here is for sale.
    </p>
  );
}
