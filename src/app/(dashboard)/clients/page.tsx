import Link from "next/link";

const clients = [
  { id: 1, name: "Aisha Rahman", email: "aisha@email.com", phone: "(416) 555-0123", projects: 2 },
  { id: 2, name: "Priya Sharma", email: "priya@email.com", phone: "(647) 555-0456", projects: 1 },
  { id: 3, name: "Fatima Ali", email: "fatima@email.com", phone: "(416) 555-0789", projects: 3 },
  { id: 4, name: "Sara Khan", email: "sara@email.com", phone: "(905) 555-0321", projects: 1 },
  { id: 5, name: "Nadia Hassan", email: "nadia@email.com", phone: "(416) 555-0654", projects: 2 },
];

export default function ClientsPage() {
  return (
    <div className="px-4 py-6 lg:px-10 lg:py-10 max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-in animate-in-1">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl text-foreground">Clients</h1>
          <p className="text-sm text-muted-foreground mt-1">{clients.length} contacts</p>
        </div>
        <Link href="/clients/new" className="btn-primary">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Client
        </Link>
      </div>

      {/* Search */}
      <div className="mb-8 animate-in animate-in-2">
        <div className="relative">
          <svg className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="text"
            placeholder="Search by name or email..."
            className="input-field pl-11"
          />
        </div>
      </div>

      {/* Client List */}
      <div className="card-flat animate-in animate-in-3">
        {clients.map((client, i) => (
          <Link
            key={client.id}
            href={`/clients/${client.id}`}
            className={`flex items-center justify-between p-4 lg:p-5 list-item-hover ${
              i !== clients.length - 1 ? "border-b border-border/50" : ""
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="avatar w-11 h-11 text-sm">
                {client.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-medium text-foreground">{client.name}</p>
                <p className="text-sm text-muted-foreground">{client.email}</p>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-sm tabular-nums text-foreground">{client.phone}</p>
              <p className="text-xs text-muted-foreground">
                {client.projects} project{client.projects !== 1 ? 's' : ''}
              </p>
            </div>
            <svg className="w-4 h-4 text-muted-foreground/50 sm:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>

      {/* Empty state hint */}
      {clients.length === 0 && (
        <div className="text-center py-16 animate-in animate-in-3">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="font-display text-lg text-foreground mb-1">No clients yet</h3>
          <p className="text-sm text-muted-foreground mb-4">Add your first client to get started</p>
          <Link href="/clients/new" className="btn-primary">
            Add Client
          </Link>
        </div>
      )}
    </div>
  );
}
