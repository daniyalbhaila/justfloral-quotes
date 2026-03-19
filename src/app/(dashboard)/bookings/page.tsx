import Link from "next/link";

const bookings = [
  { id: 1, client: "Aisha Rahman", type: "Nikkah", date: "Mar 25, 2026", status: "deposit_paid", total: 1200 },
  { id: 2, client: "Priya Sharma", type: "Mehndi", date: "Mar 28, 2026", status: "quoted", total: 850 },
  { id: 3, client: "Fatima Ali", type: "Reception", date: "Apr 2, 2026", status: "confirmed", total: 2100 },
  { id: 4, client: "Sara Khan", type: "Walima", date: "Apr 5, 2026", status: "lead", total: null },
  { id: 5, client: "Nadia Hassan", type: "Sangeet", date: "Apr 10, 2026", status: "in_progress", total: 1500 },
];

const filters = ["All", "Lead", "Quoted", "Confirmed", "Deposit Paid", "In Progress", "Completed"];

const badgeClass: Record<string, string> = {
  lead: "badge badge-lead",
  quoted: "badge badge-quoted",
  confirmed: "badge badge-confirmed",
  deposit_paid: "badge badge-deposit",
  in_progress: "badge badge-progress",
  completed: "badge badge-completed",
};

const statusLabels: Record<string, string> = {
  lead: "Lead",
  quoted: "Quoted",
  confirmed: "Confirmed",
  deposit_paid: "Deposit Paid",
  in_progress: "In Progress",
  completed: "Completed",
};

export default function BookingsPage() {
  return (
    <div className="px-4 py-6 lg:px-10 lg:py-10 max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-in animate-in-1">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl text-foreground">Bookings</h1>
          <p className="text-sm text-muted-foreground mt-1">{bookings.length} bookings</p>
        </div>
        <Link href="/bookings/new" className="btn-primary">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Booking
        </Link>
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

      {/* Booking List */}
      <div className="card-flat animate-in animate-in-3">
        {bookings.map((booking, i) => (
          <Link
            key={booking.id}
            href={`/bookings/${booking.id}`}
            className={`block p-4 lg:p-5 list-item-hover ${
              i !== bookings.length - 1 ? "border-b border-border/50" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="avatar w-11 h-11 text-sm">
                  {booking.client.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-medium text-foreground">{booking.client}</p>
                  <p className="text-sm text-muted-foreground">{booking.type}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-3 justify-end mb-1">
                  <span className="text-sm text-muted-foreground tabular-nums hidden sm:inline">{booking.date}</span>
                  <span className={badgeClass[booking.status]}>
                    {statusLabels[booking.status]}
                  </span>
                </div>
                {booking.total && (
                  <p className="text-sm font-medium tabular-nums">${booking.total.toLocaleString()}</p>
                )}
              </div>
            </div>
            {/* Mobile date */}
            <p className="text-xs text-muted-foreground mt-2 sm:hidden tabular-nums">{booking.date}</p>
          </Link>
        ))}
      </div>

      {/* Empty state */}
      {bookings.length === 0 && (
        <div className="text-center py-16 animate-in animate-in-3">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-display text-lg text-foreground mb-1">No bookings yet</h3>
          <p className="text-sm text-muted-foreground mb-4">Create your first booking to start tracking events</p>
          <Link href="/bookings/new" className="btn-primary">
            New Booking
          </Link>
        </div>
      )}
    </div>
  );
}
