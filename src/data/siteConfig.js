const BOOKING_FEE = 3000000

export const siteConfig = {
  brandName: "Solaville",
  tagline: "Harmoni Sempurna untuk Keluarga",
  // Program "cukup booking Rp3 juta"
  bookingLabel: `Rp${BOOKING_FEE / 1000000} juta`,
  // Format internasional tanpa tanda + atau spasi (+62 877-8812-0242)
  waNumber: "6281993048492",
  waMessageTemplate:
    "Halo Solaville, saya tertarik dengan informasi perumahan dan ingin bertanya lebih lanjut.",
}

export function buildWaLink(customMessage) {
  const message = customMessage || siteConfig.waMessageTemplate
  return `https://wa.me/${siteConfig.waNumber}?text=${encodeURIComponent(message)}`
}
