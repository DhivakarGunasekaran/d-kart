import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../utils/api';

export const createOrder = createAsyncThunk('orders/createOrder', async (orderData, { rejectWithValue }) => {
  try {
    const { data } = await API.post('/orders', orderData);
    return data.order;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to create order');
  }
});

export const fetchMyOrders = createAsyncThunk('orders/fetchMyOrders', async (_, { rejectWithValue }) => {
  try {
    const { data } = await API.get('/orders/mine');
    return data.orders;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to load orders');
  }
});

export const fetchOrder = createAsyncThunk('orders/fetchOrder', async (id, { rejectWithValue }) => {
  try {
    const { data } = await API.get(`/orders/${id}`);
    return data.order;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to load order');
  }
});

export const updateOrderToPaid = createAsyncThunk('orders/updateOrderToPaid', async ({ orderId, paymentIntentId }, { rejectWithValue }) => {
  try {
    const { data } = await API.put(`/orders/${orderId}/pay`, { paymentIntentId });
    return data.order;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update payment');
  }
});

// Admin thunks
export const fetchAllOrders = createAsyncThunk('orders/fetchAllOrders', async (_, { rejectWithValue }) => {
  try {
    const { data } = await API.get('/admin/orders');
    return data.orders;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to load orders');
  }
});

export const updateOrderStatus = createAsyncThunk('orders/updateOrderStatus', async ({ id, orderStatus }, { rejectWithValue }) => {
  try {
    const { data } = await API.put(`/admin/orders/${id}`, { orderStatus });
    return data.order;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update order');
  }
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    allOrders: [],
    currentOrder: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload;
        state.orders.unshift(action.payload);
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMyOrders.pending, (state) => { state.loading = true; })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchMyOrders.rejected, (state) => { state.loading = false; })
      .addCase(fetchOrder.pending, (state) => { state.loading = true; })
      .addCase(fetchOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload;
      })
      .addCase(fetchOrder.rejected, (state) => { state.loading = false; })
      .addCase(updateOrderToPaid.fulfilled, (state, action) => {
        state.currentOrder = action.payload;
      })
      .addCase(fetchAllOrders.pending, (state) => { state.loading = true; })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.allOrders = action.payload;
      })
      .addCase(fetchAllOrders.rejected, (state) => { state.loading = false; })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const index = state.allOrders.findIndex(o => o._id === action.payload._id);
        if (index !== -1) state.allOrders[index] = action.payload;
      });
  },
});

export const { clearCurrentOrder } = orderSlice.actions;
export default orderSlice.reducer;
