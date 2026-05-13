function StudentRecord(props) {
  return (
    <div className="student-card">
      {/* Accessing data using props.propertyName */}
      <p>Student ID: {props.studentID}</p>
      <p>Student Name: {props.studentName}</p>
      <hr />
    </div>
  );
}

export default StudentRecord;