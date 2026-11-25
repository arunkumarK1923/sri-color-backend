const ESTIMATOR = {
  NAME: "estimator",
  SCOPES: {
    interior_repainting: {
      id: "interior_repainting",
      name: "Interior Repainting",
      subtitle: "Touch-up putty, primer + 2 coats",
      minRate: 14,
      maxRate: 18
    },
    fresh_interior: {
      id: "fresh_interior",
      name: "Fresh Interior with Putty",
      subtitle: "Full 2 coats putty, primer + 2 coats",
      minRate: 22,
      maxRate: 28
    },
    exterior: {
      id: "exterior",
      name: "Exterior Painting",
      subtitle: "Washing, crack-seal, primer + 2 coats",
      minRate: 18,
      maxRate: 24
    },
    wood_polish: {
      id: "wood_polish",
      name: "Wood Polish (Melamine / PU)",
      subtitle: "Sanding, stain, sealer + topcoats",
      minRate: 45,
      maxRate: 65
    }
  },
  TIERS: {
    economy: {
      id: "economy",
      name: "Economy",
      brands: "Tractor / Ace / Melamine",
      multiplier: 0.85
    },
    premium: {
      id: "premium",
      name: "Premium",
      brands: "Apcolite / Apex / 1K PU",
      multiplier: 1.0
    },
    luxury: {
      id: "luxury",
      name: "Luxury",
      brands: "Royale / Ultima / 2K PU",
      multiplier: 1.35
    }
  }
};

module.exports = {
  ESTIMATOR
};
