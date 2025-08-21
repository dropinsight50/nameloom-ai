import axios from 'axios'

const WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL

if (!WEBHOOK_URL) {
	// eslint-disable-next-line no-console
	console.warn('VITE_N8N_WEBHOOK_URL is not set. Set it in .env or Netlify env vars.')
}

export async function generateNames(payload) {
	const url = WEBHOOK_URL
	if (!url) throw new Error('Webhook URL not configured')
	const { data } = await axios.post(url, payload, { timeout: 60000 })
	// Normalize response: accept array or { suggestions: [] }
	const suggestions = Array.isArray(data) ? data : (data?.suggestions || [])
	return suggestions
}
