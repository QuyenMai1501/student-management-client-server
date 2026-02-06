const express = require("express");
const cors = require("cors");
const connectToDatabase = require("./config/db/mongodb");
const StudentModel = require("./models/student");

const app = express();

connectToDatabase();

const PORT = 6789;

app.use(express.json());
app.use(cors());

app.get("/students", async (req, res) => {
  try {
    const students = await StudentModel.find({});
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({ error: "Internet Server Error" });
  }
});

app.post('/students', async (req, res) => {
    try {
        const newStudent = new StudentModel(req.body);
        await newStudent.save();
        return res.status(201).json(newStudent);
    } catch (error) {
        return res.status(400).json({ error: "Bad Request", details: error.message });
    }
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
