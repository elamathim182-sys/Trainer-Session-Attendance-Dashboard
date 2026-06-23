import { useState } from "react";

function AttendanceForm({ attendance, setAttendance }) {

  const [name, setName] = useState("");
  const [batch, setBatch] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  function markAttendance(e) {
    e.preventDefault();

    if (!name || !batch || !date) {
      alert("Please fill all fields");
       return;
}

    const newAttendance = {
      name,
      batch,
      date,
      status
    };

    setAttendance([...attendance, newAttendance]);

    setName("");
    setBatch("");
    setDate("");
    setStatus("Present");
  }

  return (
    <form onSubmit={markAttendance}>
         
      <input
        placeholder="Student Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <select
        value={batch}
        onChange={(e)=>setBatch(e.target.value)}
      >
        <option value="">Select Batch</option>
        <option value="Batch A">Batch A</option>
        <option value="Batch B">Batch B</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e)=>setDate(e.target.value)}
      />

      <select
        value={status}
        onChange={(e)=>setStatus(e.target.value)}
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>

      <button type="submit">
        Mark Attendance
      </button>

    </form>
  );
}

export default AttendanceForm;