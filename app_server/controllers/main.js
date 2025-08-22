
module.exports.index = function(req, res) {
  res.render('index', { title: 'Home Page' });
};

module.exports.signin = function(req, res) {
  res.render('signin', { title: 'Sign In' });
};

module.exports.signup = function(req, res) {
  res.render('signup', { title: 'Sign Up' });
};

module.exports.dashboard = function(req, res) {
  res.render('dashboard', { title: 'Dashboard' });
};