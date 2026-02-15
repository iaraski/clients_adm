import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteClient } from '../../entities/client/api/clients-api'

type Props = {
  open: boolean
  onClose: () => void
  id: string
}

export function ClientDeleteDialog({ open, onClose, id }: Props) {
  const qc = useQueryClient()
  const { mutateAsync, isPending } = useMutation({
    mutationFn: () => deleteClient(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['clients'] })
  })
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Удалить клиента</DialogTitle>
      <DialogContent>
        <Typography>Вы уверены, что хотите удалить клиента?</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Отмена</Button>
        <Button
          variant="contained"
          color="error"
          disabled={isPending}
          onClick={async () => {
            await mutateAsync()
            onClose()
          }}
        >
          Удалить
        </Button>
      </DialogActions>
    </Dialog>
  )
}
