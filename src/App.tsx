import { useState } from "react";
import EmployeePage from "./EmployeePage";
import ManagerPage from "./ManagerPage";

function App() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [isLoggindIn, setIsLoggedIn] = useState(false);

  const handleLogin = async () => {
    const res = await fetch(`http://localhost:3000/auth/${role}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      setIsLoggedIn(true);
    } else {
      alert(data.message);
    }
  };

  // 로그인 성공하면 다른 화면
  if (isLoggindIn) {
    if (role === "employee") {
      return <EmployeePage />;
    }
    if (role === "manager") {
      return <ManagerPage />;
    }
  }

  return (
    <div
      style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}
    >
      <div style={{ width: "300px" }}>
        <h2>로그인</h2>
        <input
          placeholder="이름"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
        />

        <input
          placeholder="비밀번호"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
        >
          <option value="employee">직원</option>
          <option value="manager">관리자</option>
        </select>
        <button
          onClick={handleLogin}
          style={{ width: "100%", padding: "10px" }}
        >
          로그인
        </button>
      </div>
    </div>
  );
}

export default App;
