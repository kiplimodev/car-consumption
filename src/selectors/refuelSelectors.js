import { createSelector } from "@reduxjs/toolkit";

export const selectRefuels = (state) => state.refuels.items;

export const selectTotalKm = createSelector(
  [selectRefuels],
  (items) => items.reduce((sum, r) => sum + r.km, 0)
);

export const selectTotalCost = createSelector(
  [selectRefuels],
  (items) => items.reduce((sum, r) => sum + r.liters * r.pricePerLiter, 0)
);

export const selectAverageConsumption = createSelector(
  [selectRefuels],
  (items) => {
    if (items.length < 2) return 0;

    const sorted = [...items].sort((a, b) => a.km - b.km);

    const kmDiff = sorted[sorted.length - 1].km - sorted[0].km;
    const totalLiters = sorted.reduce((s, r) => s + r.liters, 0);

    return kmDiff > 0 ? ((totalLiters / kmDiff) * 100).toFixed(2) : 0;
  }
);
