import { Chip } from '@mui/material'
import type { PartyType } from '../model/types'

export const partyTypeOptions: { value: PartyType; label: string }[] = [
  { value: 'INDIVIDUAL', label: 'Физ. лицо' },
  { value: 'LEGAL', label: 'Юр. лицо' }
]

export function PartyTypeChip({ value }: { value: PartyType }) {
  const label = value === 'INDIVIDUAL' ? 'Физ. лицо' : 'Юр. лицо'
  return <Chip size="small" label={label} />
}
