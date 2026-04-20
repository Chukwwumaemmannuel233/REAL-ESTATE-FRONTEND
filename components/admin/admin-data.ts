export const adminNavItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "space_dashboard" },
  { href: "/admin/properties", label: "Properties", icon: "apartment" },
  { href: "/admin/users", label: "Users", icon: "groups" },
  { href: "/admin/realtors", label: "Realtors", icon: "badge" },
  { href: "/admin/settings", label: "Settings", icon: "tune" },
];

export const adminStats = [
  { label: "Platform users", value: "1,248", detail: "Across buyer, realtor, and staff roles" },
  { label: "Live properties", value: "186", detail: "Verified and private inventory combined" },
  { label: "Open inquiries", value: "74", detail: "Waiting for follow-up or buyer action" },
  { label: "Booked calls", value: "31", detail: "Scheduled platform-assisted consultations" },
];

export const adminAlerts = [
  {
    title: "Property media review queue",
    detail: "12 listings still need complete room-by-room galleries before publication.",
    tone: "priority",
  },
  {
    title: "Buyer verification pending",
    detail: "8 buyers completed onboarding but still need identity confirmation review.",
    tone: "neutral",
  },
  {
    title: "Realtor profile completeness",
    detail: "5 realtor profiles are missing service-market details and public bios.",
    tone: "neutral",
  },
];

export const adminUsers = [
  {
    name: "Ada Nwosu",
    email: "ada@example.com",
    role: "Buyer",
    city: "Lagos",
    status: "Verified",
    access: "Expanded access",
  },
  {
    name: "Mason Reed",
    email: "mason@example.com",
    role: "Buyer",
    city: "Miami",
    status: "Onboarding",
    access: "Local access",
  },
  {
    name: "Chioma Bassey",
    email: "chioma@example.com",
    role: "Buyer",
    city: "Abuja",
    status: "Needs review",
    access: "Identity pending",
  },
];

export const adminSettingsGroups = [
  {
    title: "Authentication and trust",
    items: ["Login methods", "Buyer identity checks", "Role redirects", "Session policy"],
  },
  {
    title: "Listings and publishing",
    items: ["Property review rules", "Media completion checks", "Market visibility", "Featured inventory"],
  },
  {
    title: "Communication and AI",
    items: ["Inquiry routing", "Message prompts", "AI knowledge sync", "Booking notifications"],
  },
];
