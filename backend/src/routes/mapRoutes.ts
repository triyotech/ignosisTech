import { Router } from 'express';
import * as mapController from '../controllers/mapController';

const router = Router();

router.get('/states', mapController.getStateCounts);
router.get('/clusters', mapController.getClusters);
router.get('/stores', mapController.getStores);
router.get('/filters', mapController.getFilters);

export default router;
