import { Box, Button, MenuItem, TextField } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useState } from 'react'
import { getClientOptions } from '../../entities/client/api/clients-api'
import { getRegions } from '../../entities/region/api/regions-api'
import { partyTypeOptions } from '../../entities/client/ui/party-type-chip'

type Props = {
  value: {
    query: string
    partyType?: string
    regionId?: string
    clientId?: string
  }
  onChange: (next: Props['value']) => void
  onSearch: () => void
}

export function ClientsFilters({ value, onChange, onSearch }: Props) {
  const [parentOpen, setParentOpen] = useState(false)
  const { data: regionsData } = useQuery({
    queryKey: ['regions'],
    queryFn: getRegions,
    staleTime: 24 * 60 * 60 * 1000
  })
  const { data: parentOptionsData, refetch: refetchParentOptions } = useQuery({
    queryKey: ['client-options', value.query],
    queryFn: () => getClientOptions(value.query),
    enabled: parentOpen,
    staleTime: 0
  })
  useEffect(() => {
    if (parentOpen) refetchParentOptions()
  }, [parentOpen, refetchParentOptions])
  const regions = useMemo(() => regionsData?.items ?? [], [regionsData])
  const parents = useMemo(() => parentOptionsData?.items ?? [], [parentOptionsData])
  return (
    <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
      <TextField
        label="Поиск"
        value={value.query}
        onChange={(e) => onChange({ ...value, query: e.target.value })}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSearch()
        }}
        size="small"
      />
      <TextField
        select
        label="Тип стороны"
        value={value.partyType ?? ''}
        onChange={(e) => onChange({ ...value, partyType: e.target.value || undefined })}
        size="small"
        sx={{ minWidth: 180 }}
      >
        <MenuItem value="">Все</MenuItem>
        {partyTypeOptions.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        label="Регион"
        value={value.regionId ?? ''}
        onChange={(e) => onChange({ ...value, regionId: e.target.value || undefined })}
        size="small"
        sx={{ minWidth: 220 }}
      >
        <MenuItem value="">Все</MenuItem>
        {regions.map((r) => (
          <MenuItem key={r.id} value={r.id}>
            {r.name}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        label="Родительский клиент"
        value={value.clientId ?? ''}
        onChange={(e) => onChange({ ...value, clientId: e.target.value || undefined })}
        SelectProps={{ onOpen: () => setParentOpen(true), onClose: () => setParentOpen(false) }}
        size="small"
        sx={{ minWidth: 260 }}
      >
        <MenuItem value="">Не выбран</MenuItem>
        {parents.map((p) => (
          <MenuItem key={p.id} value={p.id}>
            {p.name}
          </MenuItem>
        ))}
      </TextField>
      <Button variant="contained" onClick={onSearch}>
        Искать
      </Button>
    </Box>
  )
}
