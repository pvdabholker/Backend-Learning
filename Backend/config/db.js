const mongoose = require('mongoose');

const connection = mongoose.connect('mongodb://127.0.0.1:27017/Backend')
  .then(() => {
      console.log('Connected to the database');
  })
  .catch((err) => {
      console.error('Database connection error:', err);
  });

module.exports = connection;
