const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/+$/, '')

export async function submitEnquiry(enquiry) {
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enquiry),
    })
  } catch {
    throw new Error('We could not reach the enquiry service. Please try again in a moment.')
  }

  const result = await response.json().catch(() => null)

  if (!response.ok) {
    const validationMessages = Object.values(result?.fieldErrors ?? {})
    const message = validationMessages.length
      ? validationMessages.join(' ')
      : result?.message || `The enquiry service returned HTTP ${response.status}. Please try again.`

    throw new Error(message)
  }

  return result
}
