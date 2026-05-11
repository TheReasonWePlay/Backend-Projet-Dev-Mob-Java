const express = require('express');
const router = express.Router();

const {
    getLocation,
    getLocationStat,
    getLocationById,
    addLocation,
    updateLocation,
    deleteLocation
} = require('../controllers/location_controller');

router.get('/', getLocation);
router.get('/stat/', getLocationStat);
router.get('/:id', getLocationById);

router.post('/', addLocation);

router.put('/:id', updateLocation);

router.delete('/:id', deleteLocation);

module.exports = router;