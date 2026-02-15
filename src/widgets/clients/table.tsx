import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { IconButton, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
  type OnChangeFn
} from '@tanstack/react-table'
import { useMemo } from 'react'
import type { Client } from '../../entities/client/model/types'
import { PartyTypeChip } from '../../entities/client/ui/party-type-chip'

type Props = {
  data: Client[]
  onEdit: (client: Client) => void
  onDelete: (client: Client) => void
  sorting: SortingState
  onSortingChange: OnChangeFn<SortingState>
}

export function ClientsTable({ data, onEdit, onDelete, sorting, onSortingChange }: Props) {
  const columns = useMemo<ColumnDef<Client>[]>(() => {
    return [
      { accessorKey: 'name', header: 'Название' },
      { accessorKey: 'fullName', header: 'Полное имя' },
      {
        accessorKey: 'partyType',
        header: 'Тип стороны',
        cell: ({ getValue }) => <PartyTypeChip value={getValue() as any} />
      },
      { accessorKey: 'inn', header: 'ИНН' },
      { accessorKey: 'createdAt', header: 'Создан' },
      { accessorKey: 'updatedAt', header: 'Обновлён' },
      {
        id: 'actions',
        header: '',
        cell: ({ row }) => (
          <>
            <IconButton size="small" onClick={() => onEdit(row.original)} aria-label="edit">
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={() => onDelete(row.original)} aria-label="delete" color="error">
              <DeleteIcon fontSize="small" />
            </IconButton>
          </>
        )
      }
    ]
  }, [onEdit])
  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel()
  })
  return (
    <Table size="small">
      <TableHead>
        {table.getHeaderGroups().map((hg) => (
          <TableRow key={hg.id}>
            {hg.headers.map((h) => (
              <TableCell
                key={h.id}
                onClick={h.column.getToggleSortingHandler()}
                sx={{ cursor: h.column.getCanSort() ? 'pointer' : 'default' }}
              >
                {flexRender(h.column.columnDef.header, h.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableHead>
      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id}>
                {flexRender(cell.column.columnDef.cell ?? ((ctx) => ctx.getValue() as any), cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
