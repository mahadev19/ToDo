const SERVER_URL = 'http://localhost:4000'

export async function getServerMessage() {
  const response = await fetch(SERVER_URL)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.text()
}
