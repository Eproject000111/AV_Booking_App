const path = require('path');

module.exports = (app) => {
    app.get('/', (req, res) => {
        res.render(path.join(__dirname,'..','layout'), { page: 'main' });
    });

    app.get('/login', isNotAuthenticated, (req, res) => {
        res.render(path.join(__dirname,'..','layout'), { page: 'auth/login' });
    });

    app.get('/dashboard', (req, res) => {
        res.render(path.join(__dirname,'..','pages/layout'), { page: 'components/dashboard' });
    });

    return app
}

function isAuthenticated(req, res, next) {
  if (req.session.user) {
    return next();
  }
  return res.redirect('/login');
}

function isNotAuthenticated(req, res, next) {
  if (req.session.user) {
        return res.redirect('/');
  }
  next();
}