const middleware = require('../middleware/index.middleware');

module.exports = (app) => {
    app.use('/auth', 
        // middleware.ApiAccessConfig('1'),
        require('./auth.routes')
    );

    app.use('/user', 
        // middleware.ApiAccessConfig('2'),
        require('./user.routes')
    );

    app.use('/api',
        // middleware.ApiAccessConfig('3'),
        require('./api.routes')
    );

    app.use('/sidebar', 
        // middleware.ApiAccessConfig('4'),
        require('./sidebar.routes')
    );

    app.use('/dashboard', 
        // middleware.ApiAccessConfig('5'),
        require('./dashboard.routes')
    );

    app.use('/booking', 
        // middleware.ApiAccessConfig('6'),
        require('./booking.routes')
    );

    app.use('/role', 
        // middleware.ApiAccessConfig('6'),
        require('./userRole.routes')
    );

    app.use('/permission', 
        // middleware.ApiAccessConfig('6'),
        require('./permission.routes')
    );
    // require('./auth.routes')(app,'1');
    return app
}