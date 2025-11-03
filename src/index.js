const express = require('express');
const path = require('path');
const morgan = require('morgan');
const sass = require('sass');
const { engine } = require('express-handlebars');

const app = express();
const port = 3000;

// HTTP logger
app.use(morgan('combined'));

// Static files (CSS, JS, img,...)
app.use(express.static(path.join(__dirname, 'public')));

// Template engine
app.engine('hbs', engine({
  extname: '.hbs',
  // 👇 thêm thư mục layout và partials
  layoutsDir: path.join(__dirname, 'resources', 'views', 'layouts'),
  partialsDir: path.join(__dirname, 'resources', 'views', 'partials'),
  defaultLayout: 'main', // nếu có file layouts/main.hbs
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources', 'views'));

// Routes
app.get('/', (req, res) => res.render('home'));
app.get('/news', (req, res) => res.render('news'));

// Start server
app.listen(port, () => console.log(`✅ Server running at http://localhost:${port}`));
