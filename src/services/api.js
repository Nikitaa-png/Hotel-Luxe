const BASE_URL = 'https://demohotelsapi.pythonanywhere.com'

export async function fetchHotels() {
  const res = await fetch(`${BASE_URL}/hotels/`)
  if (!res.ok) throw new Error('Failed to fetch hotels')
  const json = await res.json()
  return json.data
}

export async function fetchHotelById(id) {
  const res = await fetch(`${BASE_URL}/hotels/${id}/`)
  if (!res.ok) throw new Error('Hotel not found')
  const json = await res.json()
  return json.data
}
