import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { MapState, ViewportBounds, ZoomTier, Store } from '../types';

const initialState: MapState = {
    tier: 1,
    zoom: 4,
    bounds: null,
    isLoading: false,
    selectedStore: null,
};

const mapSlice = createSlice({
    name: 'map',
    initialState,
    reducers: {
        setZoom(state, action: PayloadAction<number>) {
            state.zoom = action.payload;
            const z = action.payload;
            state.tier = (z <= 6 ? 1 : z <= 11 ? 2 : 3) as ZoomTier;
        },
        setBounds(state, action: PayloadAction<ViewportBounds>) {
            state.bounds = action.payload;
        },
        setTier(state, action: PayloadAction<ZoomTier>) {
            state.tier = action.payload;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.isLoading = action.payload;
        },
        setSelectedStore(state, action: PayloadAction<Store | null>) {
            state.selectedStore = action.payload;
        },
    },
});

export const { setZoom, setBounds, setTier, setLoading, setSelectedStore } = mapSlice.actions;
export default mapSlice.reducer;
