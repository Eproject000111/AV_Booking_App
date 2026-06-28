const express = require("express");
const cors = require("cors");
const app = express();
const helmet = require('helmet');
var cookieParser = require('cookie-parser');
const session = require('express-session');
const MongoStore = require("connect-mongo").default;
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const path = require('path');
config = require('config')
const expressLayouts = require('express-ejs-layouts');
const middleware = require("./middleware/index.middleware");
const connectDB = require('./config/database/mongoDb');

(async () => {
	try {
		await connectDB(config);

		// Use helmet middleware
		app.use(helmet());

		app.use(cors({
			origin: true,
			credentials: true
		}));

		app.use(express.json());

		// Parse application/json
		app.use(bodyParser.json());

		// Parse application/x-www-form-urlencoded
		app.use(bodyParser.urlencoded({ extended: true }));

		app.use(cookieParser());

		app.set('view engine', 'ejs');

		app.use(session({
		name: "av_session",
		secret: 'secret-key',
		resave: false,
		saveUninitialized: false,
		// rolling: true,
		store: MongoStore.create({
			mongoUrl: "mongodb+srv://ajay123:ajay123@cluster0.akduoio.mongodb.net/session-db?appName=Cluster0"
		}),
		cookie: {
			secure: false,          // true in HTTPS
			httpOnly: true,
			sameSite: "lax",
			maxAge: 1000 * 60 * 60  // 1 hour
			}
		}));

		app.use((req, res, next) => {
		res.setHeader(
			"Content-Security-Policy",
			"script-src 'self' https://cdn.jsdelivr.net",
		);
		next();
		});

		//App middleware
		app.use(middleware.Response());
		// app.use(middleware.Logger());
		app.use(middleware.Auth.authCheck());

		// Routes
		const mainRouter = express.Router();
		const mainRoutes = require('./routes/index')(mainRouter);
		app.use('/app', mainRoutes);

		// This line enables CSS, JS, images
		app.use(express.static(path.join(__dirname, 'public')));

		// Serve index.html on root
		const fileRoute = require('./public/routes/index')(mainRouter);
		app.use('/', fileRoute);

		// Global Error Handler
		app.use(middleware.globalErrorHandler());

		app.listen(config.get('PORT'), () => {
			console.log('<------------------Server Running------------------------->')
			console.log(`🚀 Server running on http://localhost:${config.get('PORT')}`);
			console.log('<-------------------------------------------------------->')
		});

		process.on('uncaughtException', (err) => {
			console.log('UNCAUGHT EXCEPTION');
			console.log(err);
		});

		process.on('unhandledRejection', (err) => {
			console.log('UNHANDLED REJECTION');
			console.log(err);
		});

		process.on('SIGINT', async () => {
			console.log('🔴 Closing MongoDB connection...');
			await mongoose.connection.close();
			process.exit(0);
		});


	}
	catch(err){
		console.log(err)
	}

})();

