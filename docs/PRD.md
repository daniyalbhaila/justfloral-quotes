# Just Floral Decor - Quoting & Booking Management Tool

## 1. Executive Summary

**Product Name:** Just Floral Quotes

**Problem:** Zoha runs Just Floral Decor alongside a full-time job. Currently spending excessive time manually creating quotes, formatting them, and emailing clients.

**Solution:** A mobile-first web app that automates quote creation, PDF generation, email delivery, and booking tracking.

**Target Users:**
- Primary: Zoha (owner)
- Secondary: Family members helping with the business

---

## 2. Core Concepts (Simplified)

### The Model

```
Client: Priya Sharma
└── Booking (one per client wedding)
    ├── Event: Mehndi (March 28)
    │   ├── Bouquet - $200
    │   └── Centerpieces x10 - $500
    │
    ├── Event: Nikkah (March 29)
    │   ├── Stage backdrop - $800
    │   └── Garlands - $150
    │
    ├── Total: $1,650
    ├── Status: Confirmed
    ├── Deposit Paid: $825
    └── Balance: $825
```

### Key Principles

1. **Booking** = The client's order (one per wedding, typically)
2. **Events** = Individual occasions with dates (Mehndi, Nikkah, Reception, etc.)
3. **Items** = Services/products attached to each event
4. **Quote** = PDF sent for approval (simpler document, no signatures)
5. **Contract** = PDF sent after approval (full legal terms, signature lines, payment info)

### Workflow

1. Client inquires → Create client + booking
2. Add events (dates they want)
3. Add items to each event (from catalog or custom)
4. Click "Send Quote" → Generates & emails Quote PDF for approval
5. Client wants changes? → Edit items, resend quote
6. Client confirms → Mark booking as confirmed
7. Click "Send Contract" → Generates & emails Contract PDF with legal terms
8. Deposit received → Mark deposit paid
9. Event day → Mark completed

---

## 3. MVP Features

### Client Management
- Create/edit clients (name, email, phone, notes)
- Searchable client list
- View client's booking and events

### Booking Management
- One booking per client (typically)
- Status pipeline: Lead → Quoted → Confirmed → In Progress → Completed
- Track total, deposit paid, balance remaining
- Notes field

### Event Management
- Multiple events per booking
- Event types: Nikkah, Mehndi, Walima, Reception, Sangeet, Mayun, Other
- Each event has: type, date, venue (optional), notes
- Events appear in calendar/upcoming views

### Item Management
- Add items to events from service catalog
- Add custom one-off items
- Per-item: description, price, quantity
- Auto-calculate event subtotals and booking total

### Service Catalog
- Reusable services with base prices
- Categories: Packages, Jewelry, Garlands, Bouquets, Decor, Add-ons
- Each item: name, description, base price
- Active/inactive toggle

### Quote Generation (PDF) - For Approval
- "Send Quote" button on booking
- Clean, professional PDF for client review:
  - Logo and business info
  - Client details
  - Events with dates
  - Itemized services per event (description, qty, price, total)
  - Subtotals per event
  - Grand total with tax
  - Deposit amount required
  - Quote validity (14 days default)
- Auto-generated quote number (JFD-2024-0001)

### Contract Generation (PDF) - After Approval
- "Send Contract" button on confirmed bookings
- Full legal document with signature lines:
  - Logo and business info (header)
  - Client details section
  - Event details (type, date, venue)
  - Pickup/delivery info (location, date, time)
  - Services table (item, quantity, price per unit, total)
  - Item details/descriptions (below table)
  - Payment terms section:
    - 50% deposit required
    - Balance due 1 day before event
    - e-Transfer email address
  - Legal terms & conditions:
    - Cancellation policy
    - Liability disclaimer
    - Weather policy
    - Floral disclaimer
    - Alteration policy
    - Care instructions
  - Signature lines (client + date)
- Same quote number as Quote PDF

### Email Integration
- One-click send with PDF attachment
- Separate templates for Quote vs Contract emails
- Log when documents were sent (type: quote/contract)

### Payment Tracking
- Record payments on booking (amount, date, method)
- Methods: e-Transfer, cash, card
- Auto-calculate remaining balance
- Visual payment status indicators

### Dashboard
- Revenue this month
- Pending bookings (quoted but not confirmed)
- Upcoming events (next 30 days)
- Quick actions: New booking, New client

### Calendar View (Future)
- View all events by date
- Click to open booking

---

## 4. Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14+ (App Router) |
| Styling | Tailwind CSS + shadcn/ui |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Email | Resend |
| PDF | @react-pdf/renderer |
| Hosting | Vercel |

---

## 5. Database Schema

```sql
-- Clients
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Bookings (one per client wedding)
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  quote_number TEXT UNIQUE, -- JFD-2024-0001
  status TEXT DEFAULT 'lead', -- lead, quoted, confirmed, deposit_paid, in_progress, completed, cancelled
  deposit_percent INTEGER DEFAULT 50,
  tax_rate DECIMAL(5,2) DEFAULT 13.00,
  include_tax BOOLEAN DEFAULT true,
  notes TEXT,
  quote_sent_at TIMESTAMPTZ, -- When quote was last sent
  contract_sent_at TIMESTAMPTZ, -- When contract was sent
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Events (multiple per booking)
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL, -- Nikkah, Mehndi, Walima, Reception, Sangeet, Mayun, Other
  event_date DATE,
  venue TEXT,
  pickup_location TEXT, -- Where client picks up items (if applicable)
  pickup_date DATE,
  pickup_time TIME,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Event Items (services for each event)
CREATE TABLE event_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  item_notes TEXT, -- Detailed description for contract (e.g., "Gold and pink baby's breath...")
  price DECIMAL(10,2) NOT NULL,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Service Catalog (reusable items)
CREATE TABLE service_catalog (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL, -- Packages, Jewelry, Garlands, Bouquets, Decor, Add-ons
  name TEXT NOT NULL,
  description TEXT,
  base_price DECIMAL(10,2),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Payments
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  method TEXT, -- e-transfer, cash, card
  payment_date DATE DEFAULT CURRENT_DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Email Log
CREATE TABLE email_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL, -- 'quote' or 'contract'
  sent_at TIMESTAMPTZ DEFAULT now(),
  recipient_email TEXT,
  subject TEXT
);

-- Settings (business config)
CREATE TABLE settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name TEXT DEFAULT 'Just Floral Decor',
  email TEXT,
  phone TEXT,
  etransfer_email TEXT, -- For payment instructions on contract
  default_tax_rate DECIMAL(5,2) DEFAULT 13.00,
  default_deposit_percent INTEGER DEFAULT 50,
  quote_validity_days INTEGER DEFAULT 14,
  contract_terms TEXT -- Customizable legal terms for contract PDF
);
```

---

## 6. Key Routes

```
/login                    - Authentication
/                         - Dashboard
/clients                  - Client list
/clients/new              - New client form
/clients/[id]             - Client detail (shows their booking)
/bookings                 - All bookings list (filterable by status)
/bookings/new             - New booking (select/create client, add events)
/bookings/[id]            - Booking detail (events, items, payments, documents)
/bookings/[id]/edit       - Edit booking/events/items
/bookings/[id]/quote      - Preview quote PDF
/bookings/[id]/contract   - Preview contract PDF
/catalog                  - Service catalog management
/settings                 - Business settings
```

### API Routes

```
GET  /api/bookings/[id]/quote.pdf     - Generate Quote PDF
GET  /api/bookings/[id]/contract.pdf  - Generate Contract PDF
POST /api/bookings/[id]/send-quote    - Email Quote to client
POST /api/bookings/[id]/send-contract - Email Contract to client
POST /api/payments                    - Record a payment
```

---

## 7. Brand

- **Primary:** #8D9B6A (sage green)
- **Secondary:** #D49E8D (dusty rose)
- **Background:** #faf6f2 (warm off-white)
- **Accent:** #DED1BD (warm beige)
- **Text:** #4e4b66 (charcoal)
- **Fonts:** Lato (body), Playfair Display (display headings)

---

## 8. Design Approach

- **Internal app:** Clean, functional UI with editorial typography (Playfair Display for headings)
- **Quote PDFs:** Premium, high-end design befitting wedding industry
- **Mobile-first:** Primary use is on phone while meeting clients

---

## 9. Calculated Fields (Computed, Not Stored)

These are calculated on-the-fly, not stored in database:

```
Event Subtotal = SUM(item.price * item.quantity) for event
Booking Subtotal = SUM(all event subtotals)
Tax Amount = Booking Subtotal * tax_rate (if include_tax)
Booking Total = Booking Subtotal + Tax Amount
Deposit Required = Booking Total * deposit_percent
Amount Paid = SUM(all payments)
Balance Remaining = Booking Total - Amount Paid
```

---

## 10. Document Contents

### Quote PDF (For Approval)
Clean, focused document for client review:

1. **Header:** Logo, business name, contact info
2. **Quote Info:** Quote number, date, validity period
3. **Client Info:** Name, email, phone
4. **Events:** For each event:
   - Event type + date
   - Itemized services (description, qty, price, line total)
   - Event subtotal
5. **Summary:**
   - Subtotal
   - Tax (if applicable)
   - Total
   - Deposit required
   - Balance due on completion
6. **Brief Terms:** Short acceptance terms
7. **Footer:** Thank you message

### Contract PDF (After Approval)
Full legal document with all details:

1. **Header:** Logo, business name, contact info
2. **Client Details Section:** Name, email, phone
3. **Event Details Section:**
   - Event type + date
   - Venue (if applicable)
   - Pickup location, date, time (if applicable)
4. **Services Table:**
   - Item description
   - Quantity
   - Price per unit
   - Total price
5. **Item Details:** Detailed descriptions below table (colors, materials, etc.)
6. **Payment Terms:**
   - 50% deposit required to confirm
   - Balance due 1 day before event
   - e-Transfer email for payment
7. **Legal Terms & Conditions:**
   - Cancellation policy (timelines, refund rules)
   - Liability disclaimer
   - Weather/outdoor event policy
   - Floral nature disclaimer
   - Alteration policy
   - Care/aftercare instructions
8. **Signature Lines:**
   - Client signature + date
   - (Optional) Business signature + date
9. **Footer:** Contact info, thank you

---

## 11. Status Definitions

| Status | Meaning | Actions Available |
|--------|---------|-------------------|
| Lead | Initial inquiry, no quote sent yet | Send Quote |
| Quoted | Quote has been sent, awaiting response | Edit items, Resend Quote |
| Confirmed | Client accepted quote, ready for contract | Send Contract |
| Deposit Paid | Contract sent, deposit received | Record payments |
| In Progress | Event(s) happening soon or ongoing | Record final payment |
| Completed | All events done, fully paid | Archive |
| Cancelled | Booking cancelled | - |

### Document Flow

```
Lead → [Send Quote] → Quoted → [Client Approves] → Confirmed
                                                       ↓
                                              [Send Contract]
                                                       ↓
                                              Deposit Paid → In Progress → Completed
```
