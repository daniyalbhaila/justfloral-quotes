import Link from "next/link";

const quotes = [
  { id: "JFD-2026-0012", client: "Priya Sharma", type: "Mehndi", amount: 850, status: "pending", date: "Mar 15, 2026" },
  { id: "JFD-2026-0011", client: "Nadia Hassan", type: "Sangeet", amount: 1200, status: "sent", date: "Mar 14, 2026" },
  { id: "JFD-2026-0010", client: "Maya Patel", type: "Reception", amount: 2100, status: "accepted", date: "Mar 12, 2026" },
  { id: "JFD-2026-0009", client: "Aisha Rahman", type: "Nikkah", amount: 1500, status: "accepted", date: "Mar 10, 2026" },
  { id: "JFD-2026-0008", client: "Fatima Ali", type: "Walima", amount: 950, status: "expired", date: "Mar 5, 2026" },
];

const filters = ["All", "Pending", "Sent", "Accepted", "Expired"];

const badgeClass: Record<string, string> = {
  draft: "badge badge-lead",
  pending: "badge badge-pending",
  sent: "badge badge-sent",
  accepted: "badge badge-accepted",
  expired: "badge badge-expired",
};

export default function QuotesPage() {
  return (
    <div className="px-4 py-6 lg:px-10 lg:py-10 max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-in animate-in-1">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl text-foreground">Quotes</h1>
          <p className="text-sm text-muted-foreground mt-1">{quotes.length} quotes</p>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-4 px-4 lg:mx-0 lg:px-0 no-scrollbar animate-in animate-in-2">
        {filters.map((filter, i) => (
          <button
            key={filter}
            className={i === 0 ? "filter-pill filter-pill-active" : "filter-pill filter-pill-inactive"}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Quote List */}
      <div className="card-flat animate-in animate-in-3">
        {quotes.map((quote, i) => (
          <Link
            key={quote.id}
            href={`/quotes/${quote.id}`}
            className={`block p-4 lg:p-5 list-item-hover ${
              i !== quotes.length - 1 ? "border-b border-border/50" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{quote.client}</p>
                <p className="text-sm text-muted-foreground">
                  <span className="tabular-nums">{quote.id}</span>
                  <span className="mx-1.5 text-border">·</span>
                  {quote.type}
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-3 justify-end mb-1">
                  <span className="font-display text-lg tabular-nums">${quote.amount.toLocaleString()}</span>
                  <span className={badgeClass[quote.status]}>
                    {quote.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground tabular-nums">{quote.date}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty state */}
      {quotes.length === 0 && (
        <div className="text-center py-16 animate-in animate-in-3">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="font-display text-lg text-foreground mb-1">No quotes yet</h3>
          <p className="text-sm text-muted-foreground mb-4">Quotes will appear here once you create them from projects</p>
        </div>
      )}
    </div>
  );
}
