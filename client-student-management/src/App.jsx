import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    major: "",
    contact: {
      email: "",
      phone: ""
    }
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchStudents = () => {
    fetch("http://localhost:6789/students")
      .then((response) => response.json())
      .then((data) => setStudents(data))
      .catch(error => console.error("Error fetching students", error));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("contact.")) {
      const contactField = name.split(".")[1];
      setFormData({
        ...formData,
        contact: {
          ...formData.contact,
          [contactField]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const submitData = {
        name: formData.name,
        age: parseInt(formData.age),
        major: formData.major,
        contact: formData.contact
      };

      const response = await fetch("http://localhost:6789/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(submitData)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("Student added successfully!");
        setFormData({
          name: "",
          age: "",
          major: "",
          contact: {
            email: "",
            phone: ""
          }
        });
        fetchStudents();
      } else {
        setError(data.details || data.error || "Failed to add student");
      }
    } catch (error) {
      setError("Error adding student: " + error.message);
    }
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      {/* Form thêm sinh viên */}
      <div className="form-container">
        <h2>Add New Student</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              maxLength={200}
              placeholder="Enter student name"
            />
          </div>

          <div className="form-group">
            <label>Age *</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              required
              min={18}
              max={150}
              placeholder="Enter age (18-150)"
            />
          </div>

          <div className="form-group">
            <label>Major *</label>
            <input
              type="text"
              name="major"
              value={formData.major}
              onChange={handleInputChange}
              required
              placeholder="Enter major"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="contact.email"
              value={formData.contact.email}
              onChange={handleInputChange}
              placeholder="Enter email"
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="contact.phone"
              value={formData.contact.phone}
              onChange={handleInputChange}
              placeholder="Enter phone number"
            />
          </div>

          <button type="submit" className="btn-submit">Add Student</button>
        </form>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
      </div>

      {/* Danh sách sinh viên */}
      <div className="students-list">
        <h2>Students List ({students.length})</h2>
        {students.length === 0 ? (
          <p>No students found</p>
        ) : (
          <div className="students-grid">
            {students.map((student) => (
              <div key={student._id} className="student-card">
                <h3>{student.name}</h3>
                <p><strong>Age:</strong> {student.age}</p>
                <p><strong>Major:</strong> {student.major}</p>
                {student.contact && (
                  <div className="contact-info">
                    {student.contact.email && <p><strong>Email:</strong> {student.contact.email}</p>}
                    {student.contact.phone && <p><strong>Phone:</strong> {student.contact.phone}</p>}
                  </div>
                )}
                <p className="timestamp">
                  <small>Created: {new Date(student.createdAt).toLocaleDateString()}</small>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
