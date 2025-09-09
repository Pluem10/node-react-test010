import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    // เรียก API แบบ proxy (/api/hello จะไป backend:3000/api/hello)
    axios.get("/api/hello")
      .then((res) => setMessage(res.data.message))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Frontend</h1>
      <p>Message from Backend:</p>
      <h2>{message || "Loading..."}</h2>
    </div>
  );
}

export default App;
