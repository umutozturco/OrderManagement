import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  addCustomer,
  fetchCustomers,
  deleteCustomer,
  updateCustomer,
} from "../features/customers/customersSlice";

import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import {
  Grid as DxGrid,
  Table,
  TableHeaderRow,
  TableEditRow,
  TableEditColumn,
} from "@devexpress/dx-react-grid-material-ui";

import { EditingState } from "@devexpress/dx-react-grid";

import { useSnackbar } from "../ui/snackbar";
import { useConfirm } from "../ui/confirm";

type FormValues = { name: string; email: string };

export default function CustomersPage() {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((s) => s.customers);

  const snackbar = useSnackbar();
  const confirm = useConfirm();

  const { register, handleSubmit, reset, formState } = useForm<FormValues>({
    defaultValues: { name: "", email: "" },
  });

  const [editingRowIds, setEditingRowIds] = useState<(string | number)[]>([]);
  const [rowChanges, setRowChanges] = useState<Record<string, any>>({});

  useEffect(() => {
    dispatch(fetchCustomers());
  }, [dispatch]);

  const onSubmit = async (data: FormValues) => {
    try {
      await dispatch(addCustomer(data)).unwrap();
      reset();
      snackbar.success("Customer added");
    } catch (e: any) {
      snackbar.error(e?.message ?? "Add failed");
    }
  };

  const columns = useMemo(
    () => [
      { name: "id", title: "Id" },
      { name: "name", title: "Name" },
      { name: "email", title: "Email" },
    ],
    []
  );

  const commitChanges = async ({ changed, deleted }: any) => {
    // DELETE: deleted -> rowId listesi
    if (deleted && deleted.length > 0) {
      const id = String(deleted[0]);
      const row = items.find((x) => x.id === id);

      const ok = await confirm({
        title: "Delete customer?",
        description: `Are you sure you want to delete "${row?.name ?? id}"?`,
        confirmText: "Delete",
        cancelText: "Cancel",
      });

      if (!ok) return;

      try {
        await dispatch(deleteCustomer(id)).unwrap();
        snackbar.success("Customer deleted");
      } catch (e: any) {
        snackbar.error(e?.message ?? "Delete failed");
      }
    }

    // UPDATE: changed -> { [rowId]: { field: value } }
    if (changed) {
      const entries = Object.entries(changed) as Array<[string, any]>;

      for (const [id, patch] of entries) {
        const current = items.find((x) => x.id === id);
        if (!current) continue;

        const nextName = patch.name ?? current.name;
        const nextEmail = patch.email ?? current.email;

        // boş gönderme vs. basit guard (UI tarafı)
        if (!nextName || !nextEmail) {
          snackbar.warning("Name and Email cannot be empty");
          continue;
        }

        try {
          await dispatch(
            updateCustomer({
              id,
              name: nextName,
              email: nextEmail,
            })
          ).unwrap();

          snackbar.success("Customer updated");
        } catch (e: any) {
          snackbar.error(e?.message ?? "Update failed");
        }
      }
    }
  };

  return (
    <Stack spacing={2} sx={{ p: 3 }}>
      <Typography variant="h5">Customers</Typography>

      <Paper sx={{ p: 2 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          component="form"
          onSubmit={handleSubmit(onSubmit)}
        >
          <TextField
            label="Name"
            {...register("name", { required: "Name is required" })}
            error={!!formState.errors.name}
            helperText={formState.errors.name?.message}
            fullWidth
          />
          <TextField
            label="Email"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" },
            })}
            error={!!formState.errors.email}
            helperText={formState.errors.email?.message}
            fullWidth
          />
          <Button type="submit" variant="contained" disabled={loading}>
            Add
          </Button>
        </Stack>
      </Paper>

      <Paper sx={{ p: 2 }}>
        {loading && <Typography>Loading...</Typography>}
        {error && <Typography color="error">{error}</Typography>}

        <DxGrid rows={items} columns={columns} getRowId={(row) => row.id}>
          <EditingState
            editingRowIds={editingRowIds}
            onEditingRowIdsChange={(ids) => setEditingRowIds(ids)}
            rowChanges={rowChanges}
            onRowChangesChange={(changes) => setRowChanges(changes as any)}
            onCommitChanges={commitChanges}
          />

          <Table />
          <TableHeaderRow />

          <TableEditRow />
          <TableEditColumn showEditCommand showDeleteCommand />
        </DxGrid>
      </Paper>
    </Stack>
  );
}
