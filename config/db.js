const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/ThreeTableJoinPopulate')

const db = mongoose.connection;

db.once('open', () => {
    console.log('Connected to the database');
});     


module.exports = db;