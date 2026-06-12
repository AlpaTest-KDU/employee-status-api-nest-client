import { useState, useEffect } from "react";

interface Employee {
  _id: string;
  name: string;
  status: string;
}

function ManagerPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [searchName, setSearchName] = useState("");
  const [workloadInputs, setWorkloadInputs] = useState<{
    [key: string]: number;
  }>({});

  const token = localStorage.getItem("token");

  const loadEmployees = async (name?: string) => {
    const url = name
      ? `http://localhost:3000/manager/employee?name=${name}`
      : `http://localhost:3000/manager/employee`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = (await res.json()) as Employee[];
    setEmployees(data);
  };

  const assignTask = async (employeeId: string) => {
    const workload = workloadInputs[employeeId] || 0;

    const res = await fetch("http://localhost:3000/manager/task", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ employeeId, workload }),
    });

    const data = (await res.json()) as { message?: string };

    if (res.ok) {
      alert("업무가 할당되었습니다.");
    } else {
      alert(data.message);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>관리자 페이지</h2>

      <div style={{ marginBottom: "10px" }}>
        <input
          placeholder="직원 이름 검색"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />
        <button onClick={() => loadEmployees(searchName)}>검색</button>
        <button onClick={() => loadEmployees()}>전체</button>
      </div>
      <table border={1} style={{ width: "100%", textAlign: "center" }}>
        <thead>
          <tr>
            <th>이름</th>
            <th>상태</th>
            <th>업무 시간(h)</th>
            <th>할당</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.status}</td>
              <td>
                <input
                  type="number"
                  min={1}
                  max={8}
                  onChange={(e) =>
                    setWorkloadInputs({
                      ...workloadInputs,
                      [emp._id]: Number(e.target.value),
                    })
                  }
                />
              </td>
              <td>
                <button onClick={() => assignTask(emp._id)}>할당</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManagerPage;
