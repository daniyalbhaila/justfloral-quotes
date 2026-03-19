import Link from "next/link";

export default function SettingsPage() {
  return (
    <div className="px-4 py-6 lg:px-10 lg:py-10 max-w-2xl">
      {/* Header */}
      <div className="mb-10 animate-in animate-in-1">
        <h1 className="font-display text-2xl lg:text-3xl text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your business preferences</p>
      </div>

      {/* Business Information */}
      <section className="mb-10 animate-in animate-in-2">
        <h2 className="section-label mb-4">Business Information</h2>
        <div className="card-flat">
          <div className="p-4 lg:p-5 border-b border-border/50">
            <label className="text-xs text-muted-foreground uppercase tracking-wide block mb-2">Business Name</label>
            <input
              type="text"
              defaultValue="Just Floral Decor"
              className="input-field"
            />
          </div>
          <div className="p-4 lg:p-5 border-b border-border/50">
            <label className="text-xs text-muted-foreground uppercase tracking-wide block mb-2">Email</label>
            <input
              type="email"
              defaultValue="hello@justfloraldecor.com"
              className="input-field"
            />
          </div>
          <div className="p-4 lg:p-5">
            <label className="text-xs text-muted-foreground uppercase tracking-wide block mb-2">Phone</label>
            <input
              type="tel"
              defaultValue="(416) 555-0000"
              className="input-field tabular-nums"
            />
          </div>
        </div>
      </section>

      {/* Quote Defaults */}
      <section className="mb-10 animate-in animate-in-3">
        <h2 className="section-label mb-4">Quote Defaults</h2>
        <div className="card-flat">
          <div className="p-4 lg:p-5 border-b border-border/50 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Tax Rate</p>
              <p className="text-xs text-muted-foreground">Applied to all new quotes</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                defaultValue="13"
                className="w-20 h-10 px-3 rounded-lg border border-border bg-white text-sm text-right tabular-nums focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
          </div>
          <div className="p-4 lg:p-5 border-b border-border/50 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Deposit Required</p>
              <p className="text-xs text-muted-foreground">Default deposit percentage</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                defaultValue="50"
                className="w-20 h-10 px-3 rounded-lg border border-border bg-white text-sm text-right tabular-nums focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
          </div>
          <div className="p-4 lg:p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Quote Validity</p>
              <p className="text-xs text-muted-foreground">Days until quote expires</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                defaultValue="14"
                className="w-20 h-10 px-3 rounded-lg border border-border bg-white text-sm text-right tabular-nums focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
              />
              <span className="text-sm text-muted-foreground">days</span>
            </div>
          </div>
        </div>
      </section>

      {/* Service Catalog */}
      <section className="animate-in animate-in-4">
        <h2 className="section-label mb-4">Service Catalog</h2>
        <Link
          href="/catalog"
          className="card-elevated flex items-center justify-between p-5 group"
        >
          <div>
            <p className="font-medium text-foreground group-hover:text-primary transition-colors">
              Manage Services & Pricing
            </p>
            <p className="text-sm text-muted-foreground mt-0.5">
              Edit your service catalog and base prices
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </Link>
      </section>

      {/* Save Button */}
      <div className="mt-10 pt-6 border-t border-border animate-in animate-in-5">
        <button className="btn-primary">
          Save Changes
        </button>
      </div>
    </div>
  );
}
