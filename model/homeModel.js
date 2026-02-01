const mongoose = require('mongoose');

const homeSchema = new mongoose.Schema({
    houseName: {type: String, required: true},
    housePrice: {type: Number, required: true},
    description: {type: String, required: true},
    photo: {type: String, required: true},
    location: {type: String, required: true}
})


module.exports = mongoose.model('Home', homeSchema);