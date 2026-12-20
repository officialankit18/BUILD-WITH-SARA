// Indicative display rate. Quotes are based on the INR amount.
export const price = amount => `₹${Number(amount).toLocaleString('en-IN')} · ≈ US$${(amount / 90).toFixed(2)}`;
