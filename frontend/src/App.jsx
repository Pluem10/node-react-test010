import { useEffect, useState } from "react";
import axios from "axios";
// functional component App
function App() {
  const [message, setMessage] = useState("");

  // state สำหรับเครื่องคิดเลข
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState(null);

  // โหลดข้อความจาก backend
  useEffect(() => {
    axios
      .get("/api/hello")
      .then((res) => setMessage(res.data.message))
      .catch((err) => console.error(err));
  }, []);

  // ฟังก์ชันเรียก API คำนวณ ผลลัพธ์จะถูกเก็บใน
  const calculate = async () => {
    try {
      const res = await axios.post("/api/calc", {
        num1: Number(num1),
        num2: Number(num2),
        operator,
      });
      setResult(res.data.result);
    } catch (err) {
      console.error(err);
      setResult("Error");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Frontend</h1>
      <p>Message from Backend:</p>
      <h2>{message || "Loading..."}</h2>

      <hr style={{ margin: "20px 0" }} />

      <h2>🧮 เครื่องคิดเลข</h2>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <select value={operator} onChange={(e) => setOperator(e.target.value)}>
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">×</option>
        <option value="/">÷</option>
      </select>
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <button onClick={calculate}>คำนวณ</button>

      {result !== null && <h3>ผลลัพธ์: {result}</h3>}
    </div>
  );
}

export default App;
