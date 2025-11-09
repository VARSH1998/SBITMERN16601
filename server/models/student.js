const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  branch: {
    type: String,
    required: true,
  },
   cgpa: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('student', studentSchema);