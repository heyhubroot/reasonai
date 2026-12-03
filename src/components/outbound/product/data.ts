import type { SignalKind } from "../SignalIcon";

/** One sample workspace, used by every demo so the page tells a single story. */
export const campaign = {
  name: "Dental Practice Expansion",
  stats: [
    { n: 247, l: "prospects" },
    { n: 64, l: "high-fit" },
    { n: 18, l: "active signals" },
    { n: 12, l: "campaigns" },
  ],
};

export type Prospect = { id: string; name: string; city: string; fit: number; kind: SignalKind; signal: string; age: string };

export const prospects: Prospect[] = [
  { id: "brightsmile", name: "BrightSmile Dental", city: "Austin, TX", fit: 94, kind: "location", signal: "Opened a second location", age: "18d" },
  { id: "harbor", name: "Harbor Family Dentistry", city: "Tampa, FL", fit: 88, kind: "hiring", signal: "Hiring a practice manager", age: "6d" },
  { id: "northgate", name: "Northgate Dental Partners", city: "Phoenix, AZ", fit: 84, kind: "leadership", signal: "New COO from a 40-site group", age: "22d" },
  { id: "lakeview", name: "Lakeview Orthodontics", city: "Raleigh, NC", fit: 81, kind: "tech", signal: "Switched booking software", age: "31d" },
  { id: "crestline", name: "Crestline Dental Group", city: "Denver, CO", fit: 76, kind: "growth", signal: "Added 3 hygienists", age: "40d" },
  { id: "maple", name: "Maple Street Smiles", city: "Boise, ID", fit: 42, kind: "location", signal: "No change in 12 months", age: "—" },
];

export const email = {
  to: "Dr. Priya Raman",
  subject: "Second location, one patient list?",
  body:
    "Hi Dr. Raman, congratulations on opening the Round Rock office last month. Most practices find the hard part isn’t the new chairs. It’s that recall reminders and follow-ups start living in two places. Worth a 15-minute look at how two-location practices run it from one place?",
};

export const funnel = [
  { n: 247, l: "Prospects analyzed" },
  { n: 64, l: "High-fit", rate: "26% of the list" },
  { n: 41, l: "Relevant opportunities", rate: "had a usable signal" },
  { n: 12, l: "Positive replies", rate: "29% of contacted" },
  { n: 7, l: "Sales conversations", rate: "booked in 3 weeks" },
];
