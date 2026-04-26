import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { FiltersState } from '../types';

const initialState: FiltersState = {
    state: '',
    brand: '',
    status: '',
    isSidebarOpen: false,
};

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setStateFilter(state, action: PayloadAction<string>) {
            state.state = action.payload;
        },
        setBrandFilter(state, action: PayloadAction<string>) {
            state.brand = action.payload;
        },
        setStatusFilter(state, action: PayloadAction<string>) {
            state.status = action.payload;
        },
        clearFilters(state) {
            state.state = '';
            state.brand = '';
            state.status = '';
        },
        toggleSidebar(state) {
            state.isSidebarOpen = !state.isSidebarOpen;
        },
        setSidebarOpen(state, action: PayloadAction<boolean>) {
            state.isSidebarOpen = action.payload;
        },
    },
});

export const {
    setStateFilter,
    setBrandFilter,
    setStatusFilter,
    clearFilters,
    toggleSidebar,
    setSidebarOpen,
} = filtersSlice.actions;

export default filtersSlice.reducer;
