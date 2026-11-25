const { LEADS } = require("../commons/constants");

// In-memory persistent storage for leads (with sample seeds)
const leadsStore = [
  {
    id: "lead-001",
    leadNumber: "SCC-2026-001",
    fullName: "Arun Kumar",
    phone: "9876543210",
    email: "arun.kumar@example.com",
    location: "RS Puram, Coimbatore",
    serviceType: LEADS.SERVICE_TYPES.INTERIOR,
    paintableAreaSqFt: 1800,
    paintTier: "Premium",
    preferredDate: "2026-11-28",
    notes: "Living room accent wall texture and full 3BHK repaint",
    status: LEADS.STATUS.SITE_VISIT_SCHEDULED,
    createdAt: new Date().toISOString()
  },
  {
    id: "lead-002",
    leadNumber: "SCC-2026-002",
    fullName: "Vignesh Tex Fab",
    phone: "9080037569",
    email: "factory@vigneshtex.com",
    location: "Veerapandi, Tiruppur",
    serviceType: LEADS.SERVICE_TYPES.INDUSTRIAL,
    paintableAreaSqFt: 6500,
    paintTier: "Premium",
    preferredDate: "2026-11-30",
    notes: "Structural steel roof truss anti-corrosive primer and synthetic enamel",
    status: LEADS.STATUS.NEW,
    createdAt: new Date().toISOString()
  }
];

function createLeadRepository() {
  async function insert(leadData) {
    const nextNum = String(leadsStore.length + 1).padStart(3, "0");
    const newLead = {
      id: `lead-${Date.now()}`,
      leadNumber: `SCC-2026-${nextNum}`,
      ...leadData,
      status: LEADS.STATUS.NEW,
      createdAt: new Date().toISOString()
    };
    leadsStore.unshift(newLead);
    return newLead;
  }

  async function findAll() {
    return [...leadsStore];
  }

  async function findById(id) {
    return leadsStore.find(item => item.id === id) || null;
  }

  return {
    insert,
    findAll,
    findById
  };
}

module.exports = {
  createLeadRepository
};
