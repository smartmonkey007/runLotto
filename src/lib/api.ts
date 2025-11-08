const API_BASE = import.meta.env.PROD ? '' : 'http://localhost:3021'

export async function fetchLotteries() {
  const response = await fetch(`${API_BASE}/api/lotteries`)
  if (!response.ok) throw new Error('Failed to fetch lotteries')
  return response.json()
}

export async function fetchNextLotteries() {
  const response = await fetch(`${API_BASE}/api/lotteries/next`)
  if (!response.ok) throw new Error('Failed to fetch next lotteries')
  return response.json()
}

export async function submitLottery(data: any) {
  const response = await fetch(`${API_BASE}/api/lotteries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Failed to submit lottery')
  return response.json()
}

export async function subscribeEmail(email: string) {
  const response = await fetch(`${API_BASE}/api/notify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  })
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || 'Failed to subscribe')
  }
  return response.json()
}
