import { useState, useEffect } from "react";

function EmployeePage() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  const token = localStorage.getItem("token");
  const payload = JSON.parse(atob(token!.split(".")[1])) as { id: string };
  const employeeId = payload.id;

  const loadEmployee = async () => {
    const res = await fetch(`http://localhost:3000/employee/${employeeId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setName(data.name);
    setStatus(data.status);
  };

  const changeStatus = async (newStatus: string) => {
    await fetch(`http://localhost:3000/employee/${employeeId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: newStatus }),
    });
    loadEmployee();
  };

  useEffect(() => {
    loadEmployee();
    // eslint-disable-next-line react-hooks/set-state-in-effect
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>직원 페이지</h2>
      <p>이름: {name}</p>
      <p>현재 상태: {status}</p>

      <button onClick={() => changeStatus("보통")}>보통</button>
      <button onClick={() => changeStatus("기분 안좋음")}>기분 안좋음</button>
      <button onClick={() => changeStatus("아파요")}>아파요</button>
      <button onClick={() => changeStatus("파업중")}>파업중</button>
    </div>
  );
}

export default EmployeePage;
