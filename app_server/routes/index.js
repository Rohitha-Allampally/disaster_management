
var express = require('express');
var router = express.Router();
var ctrlMain = require('../controllers/main');

/* Home */
router.get('/', ctrlMain.index);

/* Sign In */
router.get('/signin', ctrlMain.signin);

/* Sign Up */
router.get('/signup', ctrlMain.signup);

/* Dashboard */
router.get('/dashboard', ctrlMain.dashboard);

module.exports = router;