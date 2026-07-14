import React, { useState } from "react";

function StudentForm() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");
  const [roll, setRoll] = useState("");

  return (
    <>
      <h2>Student Form</h2>

      <label>Name: </label>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <label>Course: </label>
      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <br />
      <br />

      <label>Age: </label>
      <input
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <br />
      <br />

      <label>Roll No: </label>
      <input
        type="number"
        placeholder="Enter Roll Number"
        value={roll}
        onChange={(e) => setRoll(e.target.value)}
      />

      <hr />

      <h3>Student Details</h3>

      <p>Name: {name}</p>
      <p>Course: {course}</p>
      <p>Age: {age}</p>
      <p>Roll No: {roll}</p>
    </>
  );
}

export default StudentForm;