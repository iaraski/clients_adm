export type PartyType = 'INDIVIDUAL' | 'LEGAL'

export type Client = {
  id: string
  name: string
  fullName: string | null
  partyType: PartyType
  inn: string | null
  createdAt: string
  updatedAt: string
  regionId: string | null
  clientId: string | null
}

export type ClientsListResponse = {
  items: Client[]
  total: number
}

export type CreateClientRequest = {
  name: string
  fullName: string | null
  partyType: PartyType
  inn: string | null
}

export type UpdateClientRequest = Partial<CreateClientRequest>
