import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import AttendanceForm from "./components/AttendanceForm";
import Dashboard from "./components/Dashboard";
import AttendanceList from "./components/AttendanceList";
import Filter from "./components/Filter";
import BatchView from "./Components/BatchView";
import Footer from "./Components/Footer";


function App() {

  const [attendance, setAttendance] = useState([]);

  const [filterDate, setFilterDate] = useState("");
  const [filterBatch, setFilterBatch] = useState("");


  return (
    <div>

      <Header />

      <AttendanceForm
        attendance={attendance}
        setAttendance={setAttendance}
      />


      <Filter
        setFilterDate={setFilterDate}
        setFilterBatch={setFilterBatch}
      />


      <Dashboard
        attendance={attendance}
      />

      <BatchView
        attendance={attendance}
        />


      <AttendanceList
        attendance={attendance}
        filterDate={filterDate}
        filterBatch={filterBatch}
      />
      <Footer />

    </div>
  );
}


export default App;