-- Just Floral Quotes - Initial Database Schema
-- Created: 2026-03-18

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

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

-- Create indexes for better query performance
CREATE INDEX idx_bookings_client_id ON bookings(client_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_events_booking_id ON events(booking_id);
CREATE INDEX idx_events_date ON events(event_date);
CREATE INDEX idx_event_items_event_id ON event_items(event_id);
CREATE INDEX idx_payments_booking_id ON payments(booking_id);
CREATE INDEX idx_email_logs_booking_id ON email_logs(booking_id);

-- Insert default settings
INSERT INTO settings (
  business_name,
  email,
  phone,
  etransfer_email,
  default_tax_rate,
  default_deposit_percent,
  quote_validity_days,
  contract_terms
) VALUES (
  'Just Floral Decor',
  'justfloraldecor@example.com',
  '(555) 123-4567',
  'payments@justfloraldecor.com',
  13.00,
  50,
  14,
  'Standard terms and conditions apply. Cancellation policy: 50% refund if cancelled 30+ days before event, 25% if cancelled 15-30 days before, no refund within 15 days. All items remain property of Just Floral Decor and must be returned in original condition.'
);
