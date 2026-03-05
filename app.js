var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ROUTES
app.use('/', indexRouter);

app.use('/api/v1/products', require('./routes/products'));
app.use('/api/v1/categories', require('./routes/categories'));

app.use('/api/v1/roles', require('./routes/roles'));
app.use('/api/v1/users', require('./routes/users'));


// catch 404
app.use(function (req, res, next) {
  next(createError(404));
});


// ERROR HANDLER (trả JSON)
app.use(function (err, req, res, next) {

  res.status(err.status || 500).json({
    message: err.message,
    status: err.status || 500
  });

});

module.exports = app;