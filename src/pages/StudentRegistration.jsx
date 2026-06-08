import { useState } from "react";

const initialForm = {
  name: "",
  enrollmentNumber: "",
  branch: "",
  semester: ""
};

function StudentRegistration({ onAddStudent }) {
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onAddStudent(formData);
    setFormData(initialForm);
    setMessage("Student registered successfully.");
  };

  return (
    <section className="content-section">
      <div className="section-heading">
        <p className="eyebrow">Registration</p>
        <h1>Add a new student record.</h1>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            name="name"
            onChange={handleChange}
            placeholder="Enter student name"
            required
            type="text"
            value={formData.name}
          />
        </label>

        <label>
          Enrollment Number
          <input
            name="enrollmentNumber"
            onChange={handleChange}
            placeholder="Enter enrollment number"
            required
            type="text"
            value={formData.enrollmentNumber}
          />
        </label>

        <label>
          Branch
          <select
            name="branch"
            onChange={handleChange}
            required
            value={formData.branch}
          >
            <option value="">Select branch</option>
            <option value="Computer Engineering">Computer Engineering</option>
            <option value="Information Technology">
              Information Technology
            </option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical Engineering">
              Mechanical Engineering
            </option>
            <option value="Civil Engineering">Civil Engineering</option>
          </select>
        </label>

        <label>
          Semester
          <select
            name="semester"
            onChange={handleChange}
            required
            value={formData.semester}
          >
            <option value="">Select semester</option>
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
            <option value="5">Semester 5</option>
            <option value="6">Semester 6</option>
            <option value="7">Semester 7</option>
            <option value="8">Semester 8</option>
          </select>
        </label>

        <button className="primary-button form-button" type="submit">
          Submit Registration
        </button>

        {message && <p className="success-message">{message}</p>}
      </form>
    </section>
  );
}

export default StudentRegistration;
