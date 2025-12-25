import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api";
import type { Customer } from "../../types";

type CustomersState = {
  items: Customer[];
  loading: boolean;
  error?: string;
};

const initialState: CustomersState = {
  items: [],
  loading: false,
};

export const fetchCustomers = createAsyncThunk("customers/fetch", async () => {
  const res = await api.get<Customer[]>("/api/Customers");
  return res.data;
});

export const addCustomer = createAsyncThunk(
  "customers/add",
  async (payload: { name: string; email: string }) => {
    await api.post("/api/Customers", payload);

    // Basit ve sağlam: ekledikten sonra listeyi tekrar çek
    const res = await api.get<Customer[]>("/api/Customers");
    return res.data;
  }
);

export const deleteCustomer = createAsyncThunk(
  "customers/delete",
  async (id: string) => {
    await api.delete(`/api/Customers/${id}`);
    return id;
  }
);

export const updateCustomer = createAsyncThunk(
  "customers/update",
  async (payload: { id: string; name: string; email: string }) => {
    await api.put(`/api/Customers/${payload.id}`, {
      name: payload.name,
      email: payload.email,
    });

    // PUT 204 dönecek -> state’i payload ile güncelliyoruz
    return payload;
  }
);

const customersSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      // FETCH
      .addCase(fetchCustomers.pending, (s) => {
        s.loading = true;
        s.error = undefined;
      })
      .addCase(fetchCustomers.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload;
      })
      .addCase(fetchCustomers.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message ?? "Fetch failed";
      })

      // ADD
      .addCase(addCustomer.pending, (s) => {
        s.loading = true;
        s.error = undefined;
      })
      .addCase(addCustomer.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload;
      })
      .addCase(addCustomer.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message ?? "Add failed";
      })

      // DELETE
      .addCase(deleteCustomer.pending, (s) => {
        s.loading = true;
        s.error = undefined;
      })
      .addCase(deleteCustomer.fulfilled, (s, a) => {
        s.loading = false;
        s.items = s.items.filter((x) => x.id !== a.payload);
      })
      .addCase(deleteCustomer.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message ?? "Delete failed";
      })

      // UPDATE
      .addCase(updateCustomer.pending, (s) => {
        s.loading = true;
        s.error = undefined;
      })
      .addCase(updateCustomer.fulfilled, (s, a) => {
        s.loading = false;

        const { id, name, email } = a.payload;
        const item = s.items.find((x) => x.id === id);
        if (item) {
          item.name = name;
          item.email = email;
        }
      })
      .addCase(updateCustomer.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message ?? "Update failed";
      });
  },
});

export default customersSlice.reducer;
