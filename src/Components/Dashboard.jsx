function Dashboard({ attendance }) {

  const total = attendance.length;

  const present = attendance.filter(
    (a) => a.status === "Present"
  ).length;

  const absent = attendance.filter(
    (a) => a.status === "Absent"
  ).length;

  const percentage = total === 0 
    ? 0 
    : ((present / total) * 100).toFixed(2);

  return (
    <div className="dashboard">

      <h2>Attendance Dashboard</h2>

      <div className="cards">

        <div className="card">
          <h3>Total</h3>
          <p>{total}</p>
        </div>


        <div className="card">
          <h3>Present</h3>
          <p>{present}</p>
        </div>


        <div className="card">
          <h3>Absent</h3>
          <p>{absent}</p>
        </div>


        <div className="card">
          <h3>Percentage</h3>
          <p>{percentage}%</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
