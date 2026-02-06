const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        validate: {
            validator: function(v) {
                return v && v.length > 0 && v.length <= 200;
            },
            message: "Name cannot be empty"
        }
    },
    age: {
        type: Number,
        required: true,
        min: [18, "Age must be at least 18"],
        max: [150, "Age must be at most 150"]
    },
    contact: {
        type: Object,
        required: false,
    },
    major: {
        type: String,
        required: true
    },
    grades: {
        type: [Object],
        required: false,
    }
}, {
    timestamps: true,
    collation: 'students'
});

const StudentModel = mongoose.model('Student', studentSchema);

module.exports = StudentModel;