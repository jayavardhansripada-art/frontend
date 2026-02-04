import { useState } from "react";

export default function ReportForm() {
  const [image, setImage] = useState(null);
  const [desc, setDesc] = useState("");

  const submitReport = async () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const data = new FormData();
      data.append("image", image);
      data.append("description", desc);
      data.append("lat", pos.coords.latitude);
      data.append("lng", pos.coords.longitude);

      await fetch("http://localhost:5000/report", {
        method: "POST",
        body: data,
      });

      alert("Report submitted successfully!");
      setDesc("");
      setImage(null);
    });
  };

  return (
    <div className="card">
      <h2>📸 Report Unsafe Road</h2>
      <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      <textarea
        placeholder="Describe the issue (pothole, broken road, waterlogging...)"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <button onClick={submitReport}>Submit Report</button>
    </div>
  );
}