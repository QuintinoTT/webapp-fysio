const PLACE_ID = process.env.GOOGLE_PLACE_ID || 'ChIJCy7aEgK4uEcRzmmYsMHBjnM'
const FIELDS = 'rating,userRatingCount'

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'method_not_allowed' })
  }

  const key = process.env.GOOGLE_PLACES_API_KEY
  if (!key) return res.status(503).json({ error: 'not_configured' })

  try {
    const response = await fetch(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(PLACE_ID)}`,
        {
          headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': FIELDS },
          signal: AbortSignal.timeout(5000)
        }
    )
    if (!response.ok) return res.status(502).json({ error: 'upstream', status: response.status })

    const data = await response.json()
    const rating = Number(data.rating)
    const count = Number(data.userRatingCount)
    if (!Number.isFinite(rating) || !Number.isFinite(count) || count < 1) {
      return res.status(502).json({ error: 'no_rating' })
    }

    return res.status(200).json({ rating: Math.round(rating * 10) / 10, count })
  } catch {
    return res.status(502).json({ error: 'upstream' })
  }
}
