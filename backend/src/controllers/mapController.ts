import { Request, Response } from 'express';
import * as mapService from '../services/mapService';

export const getStateCounts = async (req: Request, res: Response) => {
    try {
        const filters = {
            state: req.query.state as string,
            brand: req.query.brand as string,
            status: req.query.status as string,
        };
        const result = await mapService.getStateCounts(filters);
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getClusters = async (req: Request, res: Response) => {
    try {
        const bounds = {
            swLat: parseFloat(req.query.swLat as string),
            swLng: parseFloat(req.query.swLng as string),
            neLat: parseFloat(req.query.neLat as string),
            neLng: parseFloat(req.query.neLng as string),
        };
        const zoom = parseInt(req.query.zoom as string);
        const filters = {
            state: req.query.state as string,
            brand: req.query.brand as string,
            status: req.query.status as string,
        };

        const result = await mapService.getClusters(bounds, zoom, filters);
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getStores = async (req: Request, res: Response) => {
    try {
        const bounds = {
            swLat: parseFloat(req.query.swLat as string),
            swLng: parseFloat(req.query.swLng as string),
            neLat: parseFloat(req.query.neLat as string),
            neLng: parseFloat(req.query.neLng as string),
        };
        const filters = {
            state: req.query.state as string,
            brand: req.query.brand as string,
            status: req.query.status as string,
        };
        const page = parseInt(req.query.page as string || '1');
        const limit = parseInt(req.query.limit as string || '2000'); // Larger limit for street view

        const result = await mapService.getStores(bounds, filters, page, limit);
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getFilters = async (req: Request, res: Response) => {
    try {
        const result = await mapService.getFilterOptions();
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
