function BatchView({ attendance }) {

  const getPercentage = (batchData) => {

    if (batchData.length === 0) {
      return 0;
    }

    const present = batchData.filter(
      (a) => a.status === "Present"
    ).length;

    return ((present / batchData.length) * 100).toFixed(2);
  };


  const batchA = attendance.filter(
    (a) => a.batch === "Batch A"
  );

  const batchB = attendance.filter(
    (a) => a.batch === "Batch B"
  );


  return (
    <div>

      <h2>Batch-wise Attendance</h2>


      <div>
        <h3>Batch A</h3>
        <p>Total: {batchA.length}</p>
        <p>Attendance: {getPercentage(batchA)}%</p>
      </div>


      <div>
        <h3>Batch B</h3>
        <p>Total: {batchB.length}</p>
        <p>Attendance: {getPercentage(batchB)}%</p>
      </div>


    </div>
  );
}

export default BatchView;