const express = require('express');
const path = require('path');
const morgan = require('morgan');
const sass = require('sass');
const { engine } = require('express-handlebars');
const Routes = require('./routes');

const app = express();
const port = 3000;

app.use(express.urlencoded({
  extended: true
}));
app.use(express.json());


// HTTP logger
app.use(morgan('combined'));

// Static files (CSS, JS, img,...)
app.use(express.static(path.join(__dirname, 'public')));

// Template engine
app.engine('hbs', engine({
  extname: '.hbs',
  layoutsDir: path.join(__dirname, 'resources', 'views', 'layouts'),
  partialsDir: path.join(__dirname, 'resources', 'views', 'partials'),
  defaultLayout: 'main', 
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources', 'views'));

// Routes init
Routes(app);

// Start server
app.listen(port, () => console.log(`✅ Server running at http://localhost:${port}`));
