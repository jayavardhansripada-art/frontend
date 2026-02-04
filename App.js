import React from "react";
import Navbar from "./components/Navbar";
import ReportForm from "./components/ReportForm";
import MapView from "./components/MapView";
import "./styles.css";

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <ReportForm />
        <MapView />
      </div>
    </>
  );
}

export default App;