var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/index', function(req, res, next) {
  res.render('index', { title: 'index' });
});
router.get('/signin', function(req, res, next) {
  res.render('signin', { title: 'signin' });

});
router.get('/signup', function(req, res, next) {
  res.render('signup', { title: 'signup' });
});
router.get('/dashboard', function(req, res, next) {
  res.render('dashboard', { title: 'dashboard' });
});
module.exports = router;
