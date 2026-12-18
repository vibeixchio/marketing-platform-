"use client";

import { ContactList, Contact } from "@/components/features/email/contact-list";

// Mock data
const mockContacts: Contact[] = [
  {
    id: "1",
    email: "emma.smith@example.com",
    firstName: "Emma",
    lastName: "Smith",
    tags: ["Lead", "VIP"],
    source: "form",
    subscribed: true,
    createdAt: new Date("2024-10-15"),
  },
  {
    id: "2",
    email: "liam.johnson@example.com",
    firstName: "Liam",
    lastName: "Johnson",
    tags: ["Customer"],
    source: "import",
    subscribed: true,
    createdAt: new Date("2024-09-20"),
  },
  {
    id: "3",
    email: "olivia.williams@example.com",
    firstName: "Olivia",
    lastName: "Williams",
    tags: ["Churned"],
    source: "manual",
    subscribed: false,
    createdAt: new Date("2024-08-10"),
  },
  {
    id: "4",
    email: "noah.brown@example.com",
    firstName: "Noah",
    lastName: "Brown",
    tags: ["Lead"],
    source: "form",
    subscribed: true,
    createdAt: new Date("2024-11-01"),
  },
  {
    id: "5",
    email: "ava.jones@example.com",
    firstName: "Ava",
    lastName: "Jones",
    tags: ["Customer", "VIP"],
    source: "import",
    subscribed: true,
    createdAt: new Date("2024-07-22"),
  },
];

export default function ContactsPage({
  params,
}: {
  params: Promise<{ workspaceId: string }>;
}) {
  return (
    <div className="p-6">
      <ContactList 
        contacts={mockContacts} 
        onImport={() => console.log("Import clicked")}
        onExport={() => console.log("Export clicked")}
      />
    </div>
  );
}