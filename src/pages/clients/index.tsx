import { Box, Button, Pagination, Paper, Stack, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import type { SortingState } from '@tanstack/react-table';
import { useCallback, useMemo, useState } from 'react';
import { getClients } from '../../entities/client/api/clients-api';
import type { Client } from '../../entities/client/model/types';
import { ClientCreateModal } from '../../features/client/create-modal';
import { ClientDeleteDialog } from '../../features/client/delete-dialog';
import { ClientEditModal } from '../../features/client/edit-modal';
import { ClientsFilters } from '../../widgets/clients/filters';
import { ClientsTable } from '../../widgets/clients/table';

export function ClientsPage() {
  const [filters, setFilters] = useState<{
    query: string;
    partyType?: string;
    regionId?: string;
    clientId?: string;
  }>({
    query: '',
  });
  const [limit, setLimit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [sorting, setSorting] = useState<SortingState>([{ id: 'name', desc: false }]);
  const [createOpen, setCreateOpen] = useState(false);
  const [edit, setEdit] = useState<{ open: boolean; id?: string }>({ open: false });
  const [del, setDel] = useState<{ open: boolean; id?: string }>({ open: false });
  const sortParam = useMemo(
    () => (sorting[0] ? `${sorting[0].id}:${sorting[0].desc ? 'desc' : 'asc'}` : undefined),
    [sorting],
  );
  const params = useMemo(
    () => ({ ...filters, limit, offset, sort: sortParam }),
    [filters, limit, offset, sortParam],
  );
  const { data, isLoading } = useQuery<Awaited<ReturnType<typeof getClients>>>({
    queryKey: ['clients', params],
    queryFn: () => getClients(params),
    placeholderData: (prev) => prev as any,
  });
  const total = data?.total ?? 0;
  const page = Math.floor(offset / limit) + 1;
  const pages = Math.max(1, Math.ceil(total / limit));
  const onSearch = useCallback(() => {
    setOffset(0);
  }, []);
  const onEdit = useCallback((client: Client) => {
    setEdit({ open: true, id: client.id });
  }, []);
  const onDelete = useCallback((client: Client) => {
    setDel({ open: true, id: client.id });
  }, []);
  return (
    <Stack spacing={2}>
      <Typography variant='h5'>Клиенты</Typography>
      <Paper sx={{ p: 2 }}>
        <ClientsFilters value={filters} onChange={setFilters} onSearch={onSearch} />
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Box display='flex' justifyContent='space-between' alignItems='center' mb={2}>
          <Typography variant='subtitle1'>Список</Typography>
          <Box display='flex' alignItems='center' gap={2}>
            <Typography variant='body2'>
              {isLoading ? 'Загрузка...' : `Найдено: ${total}`}
            </Typography>
            <Button variant='contained' onClick={() => setCreateOpen(true)}>
              Создать клиента
            </Button>
          </Box>
        </Box>
        <ClientsTable
          data={data?.items ?? []}
          onEdit={onEdit}
          onDelete={onDelete}
          sorting={sorting}
          onSortingChange={setSorting}
        />
        <Box display='flex' justifyContent='center' mt={2}>
          <Pagination
            page={page}
            count={pages}
            onChange={(_, p) => {
              setOffset((p - 1) * limit);
            }}
          />
        </Box>
      </Paper>
      <ClientCreateModal open={createOpen} onClose={() => setCreateOpen(false)} />
      {edit.open && edit.id && (
        <ClientEditModal open={edit.open} onClose={() => setEdit({ open: false })} id={edit.id} />
      )}
      {del.open && del.id && (
        <ClientDeleteDialog open={del.open} onClose={() => setDel({ open: false })} id={del.id} />
      )}
    </Stack>
  );
}
