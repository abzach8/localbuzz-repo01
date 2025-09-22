import { Router } from 'express';
const router = Router();
router.get('/', (req, res) => res.json({ message: 'Bids endpoint' }));
export default router;