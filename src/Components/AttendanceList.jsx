function AttendanceList({ attendance, filterDate, filterBatch }) {

  const filteredAttendance = attendance.filter((a) => {

    if (filterDate && a.date !== filterDate) {
      return false;
    }

    if (filterBatch && a.batch !== filterBatch) {
      return false;
    }

    return true;
  });


  return (
    <div>

      <h2>Attendance List</h2>

      <table border="1">

        <thead>
          <tr>
            <th>Name</th>
            <th>Batch</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>


        <tbody>

          {filteredAttendance.filter((a) => a.name).map((a, index) => (

            <tr key={index}>
              <td>{a.name}</td>
              <td>{a.batch}</td>
              <td>{a.date}</td>
              <td
                className={
                 a.status === "Present"
                   ? "present"
                   : "absent"
                }
               >
                {a.status}
                </td>
              
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}


export default AttendanceList;