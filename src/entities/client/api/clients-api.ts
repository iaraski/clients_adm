import type { Client, ClientsListResponse, CreateClientRequest, UpdateClientRequest, PartyType } from '../model/types'

const USE_MOCKS = (import.meta.env.VITE_USE_MOCKS as string) === 'true'
const BASE_URL: string = (import.meta.env.VITE_API_URL as string) ?? 'http://localhost:8000'

function qs(params: Record<string, string | number | boolean | undefined | null>) {
  const usp = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null) return
    usp.set(k, String(v))
  })
  return usp.toString()
}

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

let mockClients: Client[] = [
  {
    id: crypto.randomUUID(),
    name: 'ООО «Альфа»',
    fullName: 'Общество с ограниченной ответственностью «Альфа»',
    partyType: 'LEGAL',
    inn: '7701234567',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    regionId: 'r1',
    clientId: null
  },
  {
    id: crypto.randomUUID(),
    name: 'ИП Иванов',
    fullName: 'Индивидуальный предприниматель Иванов И.И.',
    partyType: 'INDIVIDUAL',
    inn: '500123456789',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    regionId: 'r2',
    clientId: null
  },
  {
    id: crypto.randomUUID(),
    name: 'ООО «Бета»',
    fullName: 'Общество с ограниченной ответственностью «Бета»',
    partyType: 'LEGAL',
    inn: '7809876543',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    regionId: 'r1',
    clientId: null
  }
]

function matchQuery(c: Client, q?: string) {
  if (!q) return true
  const s = q.toLowerCase()
  return (
    c.name.toLowerCase().includes(s) ||
    (c.fullName ?? '').toLowerCase().includes(s) ||
    (c.inn ?? '').toLowerCase().includes(s)
  )
}

function sortClients(items: Client[], sort?: string) {
  if (!sort) return items
  const [field, dir] = sort.split(':')
  const desc = dir === 'desc'
  return [...items].sort((a: any, b: any) => {
    const av = a[field]
    const bv = b[field]
    if (av === bv) return 0
    if (av == null) return desc ? 1 : -1
    if (bv == null) return desc ? -1 : 1
    return (av > bv ? 1 : -1) * (desc ? -1 : 1)
  })
}

export async function getClients(params: {
  query?: string
  partyType?: string
  regionId?: string
  clientId?: string
  limit: number
  offset: number
  sort?: string
}): Promise<ClientsListResponse> {
  if (USE_MOCKS) {
    await delay(200)
    let items = mockClients.filter(
      (c) =>
        matchQuery(c, params.query) &&
        (!params.partyType || c.partyType === (params.partyType as PartyType)) &&
        (!params.regionId || c.regionId === params.regionId) &&
        (!params.clientId || c.clientId === params.clientId)
    )
    items = sortClients(items, params.sort)
    const total = items.length
    const sliced = items.slice(params.offset, params.offset + params.limit)
    return { items: sliced, total }
  }
  const url = `${BASE_URL}/clients?${qs(params)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch clients')
  return res.json()
}

export async function getClient(id: string): Promise<Client> {
  if (USE_MOCKS) {
    await delay(150)
    const found = mockClients.find((c) => c.id === id)
    if (!found) throw new Error('Client not found')
    return found
  }
  const res = await fetch(`${BASE_URL}/clients/${id}`)
  if (!res.ok) throw new Error('Failed to fetch client')
  return res.json()
}

export async function createClient(body: CreateClientRequest): Promise<Client> {
  if (USE_MOCKS) {
    await delay(200)
    const now = new Date().toISOString()
    const created: Client = {
      id: crypto.randomUUID(),
      name: body.name,
      fullName: body.fullName,
      partyType: body.partyType,
      inn: body.inn,
      createdAt: now,
      updatedAt: now,
      regionId: null,
      clientId: null
    }
    mockClients.unshift(created)
    return created
  }
  const res = await fetch(`${BASE_URL}/clients`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (!res.ok) throw new Error('Failed to create client')
  return res.json()
}

export async function updateClient(id: string, body: UpdateClientRequest): Promise<Client> {
  if (USE_MOCKS) {
    await delay(200)
    const idx = mockClients.findIndex((c) => c.id === id)
    if (idx === -1) throw new Error('Client not found')
    const updated: Client = {
      ...mockClients[idx],
      ...body,
      updatedAt: new Date().toISOString()
    }
    mockClients[idx] = updated
    return updated
  }
  const res = await fetch(`${BASE_URL}/clients/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (!res.ok) throw new Error('Failed to update client')
  return res.json()
}

export async function deleteClient(id: string): Promise<{ ok: boolean }> {
  if (USE_MOCKS) {
    await delay(150)
    mockClients = mockClients.filter((c) => c.id !== id)
    return { ok: true }
  }
  const res = await fetch(`${BASE_URL}/clients/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete client')
  return res.json()
}

export async function getClientOptions(search?: string): Promise<{ items: { id: string; name: string }[] }> {
  if (USE_MOCKS) {
    await delay(150)
    const s = (search ?? '').toLowerCase()
    const items = mockClients
      .filter((c) => (s ? c.name.toLowerCase().includes(s) : true))
      .slice(0, 20)
      .map((c) => ({ id: c.id, name: c.name }))
    return { items }
  }
  const url = `${BASE_URL}/clients/options?${qs({ query: search })}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch client options')
  return res.json()
}
