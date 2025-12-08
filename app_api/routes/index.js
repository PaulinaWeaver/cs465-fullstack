const express = require('express'); // Express app
const router = express.Router();  // Router logic

// Import controllers
const tripsController = require('../controllers/trips');

// Define route for trips endpoint
router
    .route('/trips')
    .get(tripsController.tripsList)  // GET Method routes tripList
    .post(tripsController.tripsAddTrip); //POST method adds trip

// // GET Method routes tripsFindByCode
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip); 

module.exports = router;

