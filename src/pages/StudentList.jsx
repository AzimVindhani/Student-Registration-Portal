function StudentList({ students }) {
  return (
    <section className="content-section">
      <div className="list-header">
        <div className="section-heading">
          <p className="eyebrow">Student List</p>
          <h1>Registered student records.</h1>
        </div>
        <div className="total-card">
          <span>{students.length}</span>
          <p>Total Registered Students</p>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <h2>No students registered yet.</h2>
          <p>Submit the registration form to display student records here.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Enrollment Number</th>
                <th>Branch</th>
                <th>Semester</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td data-label="Name">{student.name}</td>
                  <td data-label="Enrollment Number">
                    {student.enrollmentNumber}
                  </td>
                  <td data-label="Branch">{student.branch}</td>
                  <td data-label="Semester">Semester {student.semester}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;
