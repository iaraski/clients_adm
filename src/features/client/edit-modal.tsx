import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField } from '@mui/material'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { getClient, updateClient } from '../../entities/client/api/clients-api'
import { partyTypeOptions } from '../../entities/client/ui/party-type-chip'

const schema = z.object({
  name: z.string().min(1),
  fullName: z.string().optional().nullable(),
  partyType: z.enum(['INDIVIDUAL', 'LEGAL']),
  inn: z
    .string()
    .optional()
    .nullable()
    .refine((v) => (v == null || v === '' ? true : /^\d{10,12}$/.test(v)), { message: 'Некорректный ИНН' })
})

type FormValues = z.infer<typeof schema>

type Props = {
  open: boolean
  onClose: () => void
  id: string
}

export function ClientEditModal({ open, onClose, id }: Props) {
  const queryClient = useQueryClient()
  const { data } = useQuery({ queryKey: ['client', id], queryFn: () => getClient(id), enabled: open })
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (payload: FormValues) => updateClient(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clients'] })
  })
  const { handleSubmit, register, formState, setValue, watch, reset } = useForm<FormValues>({
    resolver: zodResolver(schema)
  })
  const values = watch()
  if (data && open) {
    reset({
      name: data.name,
      fullName: data.fullName ?? '',
      partyType: data.partyType,
      inn: data.inn ?? ''
    })
  }
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Редактирование клиента</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField label="Название" {...register('name')} error={!!formState.errors.name} helperText={formState.errors.name?.message} />
          <TextField label="Полное имя" {...register('fullName')} />
          <TextField
            select
            label="Тип стороны"
            value={values.partyType ?? 'INDIVIDUAL'}
            onChange={(e) => setValue('partyType', e.target.value as any, { shouldDirty: true })}
          >
            {partyTypeOptions.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField label="ИНН" {...register('inn')} error={!!formState.errors.inn} helperText={formState.errors.inn?.message} />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Отмена</Button>
        <Button
          variant="contained"
          disabled={isPending}
          onClick={handleSubmit(async (payload) => {
            await mutateAsync(payload)
            onClose()
          })}
        >
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  )
}
