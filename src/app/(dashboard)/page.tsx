import Link from "next/link";

// Placeholder data - will be replaced with real data from Supabase
const stats = {
  revenueThisMonth: 2450,
  pendingQuotes: 3,
  upcomingEvents: 5,
  totalClients: 24,
};

const upcomingEvents = [
  { id: 1, client: "Aisha Rahman", type: "Nikkah", date: "Mar 25", status: "confirmed" },
  { id: 2, client: "Priya Sharma", type: "Mehndi", date: "Mar 28", status: "quoted" },
  { id: 3, client: "Fatima Ali", type: "Reception", date: "Apr 2", status: "confirmed" },
  { id: 4, client: "Sara Khan", type: "Walima", date: "Apr 5", status: "lead" },
];

const recentQuotes = [
  { id: 1, client: "Priya Sharma", amount: 850, status: "pending", date: "Mar 15" },
  { id: 2, client: "Nadia Hassan", amount: 1200, status: "sent", date: "Mar 14" },
  { id: 3, client: "Maya Patel", amount: 650, status: "accepted", date: "Mar 12" },
];

const badgeClass: Record<string, string> = {
  lead: "badge badge-lead",
  quoted: "badge badge-quoted",
  confirmed: "badge badge-confirmed",
  pending: "badge badge-pending",
  sent: "badge badge-sent",
  accepted: "badge badge-accepted",
};

export default function DashboardPage() {
  return (
    <div className="px-4 py-6 lg:px-10 lg:py-10 max-w-6xl">
      {/* Quick Actions */}
      <div className="flex gap-3 mb-10 animate-in animate-in-1">
        <Link href="/projects/new" className="btn-primary">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Project
        </Link>
        <Link href="/clients/new" className="btn-secondary">
          Add Client
        </Link>
      </div>

      {/* Stats Grid - Editorial style with large serif numbers */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12 animate-in animate-in-2">
        <div className="card-elevated p-5 lg:p-6">
          <p className="section-label mb-2">Revenue</p>
          <p className="stat-number text-3xl lg:text-4xl text-foreground">
            ${stats.revenueThisMonth.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-1">this month</p>
        </div>
        <div className="card-elevated p-5 lg:p-6">
          <p className="section-label mb-2">Pending</p>
          <p className="stat-number text-3xl lg:text-4xl text-foreground">
            {stats.pendingQuotes}
          </p>
          <p className="text-xs text-muted-foreground mt-1">quotes awaiting</p>
        </div>
        <div className="card-elevated p-5 lg:p-6">
          <p className="section-label mb-2">Upcoming</p>
          <p className="stat-number text-3xl lg:text-4xl text-foreground">
            {stats.upcomingEvents}
          </p>
          <p className="text-xs text-muted-foreground mt-1">events booked</p>
        </div>
        <div className="card-elevated p-5 lg:p-6">
          <p className="section-label mb-2">Clients</p>
          <p className="stat-number text-3xl lg:text-4xl text-foreground">
            {stats.totalClients}
          </p>
          <p className="text-xs text-muted-foreground mt-1">total contacts</p>
        </div>
      </div>

      {/* Two column layout */}
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
        {/* Upcoming Events */}
        <section className="animate-in animate-in-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-label">Upcoming Events</h2>
            <Link href="/projects" className="text-sm text-primary link-underline">
              View all
            </Link>
          </div>
          <div className="card-flat">
            {upcomingEvents.map((event, i) => (
              <Link
                key={event.id}
                href={`/projects/${event.id}`}
                className={`flex items-center justify-between p-4 list-item-hover ${
                  i !== upcomingEvents.length - 1 ? "border-b border-border/50" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="avatar">
                    {event.client.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{event.client}</p>
                    <p className="text-xs text-muted-foreground">{event.type}</p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-3">
                  <span className="text-sm text-muted-foreground tabular-nums">{event.date}</span>
                  <span className={badgeClass[event.status]}>
                    {event.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Quotes */}
        <section className="animate-in animate-in-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-label">Recent Quotes</h2>
            <Link href="/quotes" className="text-sm text-primary link-underline">
              View all
            </Link>
          </div>
          <div className="card-flat">
            {recentQuotes.map((quote, i) => (
              <Link
                key={quote.id}
                href={`/quotes/${quote.id}`}
                className={`flex items-center justify-between p-4 list-item-hover ${
                  i !== recentQuotes.length - 1 ? "border-b border-border/50" : ""
                }`}
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{quote.client}</p>
                  <p className="text-xs text-muted-foreground">{quote.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium tabular-nums">${quote.amount}</span>
                  <span className={badgeClass[quote.status]}>
                    {quote.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
