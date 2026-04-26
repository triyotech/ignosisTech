import { useCallback, useEffect } from 'react';
import { useMap } from '@vis.gl/react-google-maps';
import { useDebouncedCallback } from 'use-debounce';
import { useAppDispatch } from '../store';
import { setZoom, setBounds } from '../store/mapSlice';
import type { ViewportBounds } from '../types';

export const useViewport = () => {
    const map = useMap();
    const dispatch = useAppDispatch();

    const updateViewport = useCallback(() => {
        if (!map) return;
        const bounds = map.getBounds();
        const zoom = map.getZoom();
        if (!bounds || zoom === undefined) return;

        const ne = bounds.getNorthEast();
        const sw = bounds.getSouthWest();
        const viewport: ViewportBounds = {
            swLat: sw.lat(),
            swLng: sw.lng(),
            neLat: ne.lat(),
            neLng: ne.lng(),
        };

        dispatch(setZoom(zoom));
        dispatch(setBounds(viewport));
    }, [map, dispatch]);

    // Debounce 250ms to avoid firing on every pixel pan
    const debouncedUpdate = useDebouncedCallback(updateViewport, 250);

    useEffect(() => {
        if (!map) return;

        const boundsListener = map.addListener('bounds_changed', debouncedUpdate);
        const zoomListener = map.addListener('zoom_changed', debouncedUpdate);

        // Initial call
        updateViewport();

        return () => {
            boundsListener.remove();
            zoomListener.remove();
        };
    }, [map, debouncedUpdate, updateViewport]);

    return { updateViewport };
};
