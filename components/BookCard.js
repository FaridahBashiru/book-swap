const SPINE_COLORS = {
  forest: "bg-forest",
  gold: "bg-gold",
  rust: "bg-rust",
};

export default function BookCard({ book }) {
  return (
    <div className="flex bg-card rounded-md overflow-hidden shadow-sm border border-ink/10">
      <div className={`w-3 shrink-0 ${SPINE_COLORS[book.spine] || "bg-forest"}`} />
      <div className="p-5 flex flex-col gap-2 flex-1">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink leading-snug">
            {book.title}
          </h3>
          <p className="text-sm text-muted">{book.author}</p>
        </div>

        <p className="text-sm text-ink/80 leading-relaxed">{book.note}</p>

        <div className="flex items-center justify-between mt-2 pt-3 border-t border-ink/10 text-xs text-muted">
          <span>Condition: {book.condition}</span>
          <span>Owner: {book.owner}</span>
        </div>
      </div>
    </div>
  );
}
