import React from "react";

function ListPerson() {
  const people = [
    { name: "Alice", age: 15 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 25 },
    { name: "Avid", age: 40 },
    { name: "Eve", age: 18 },
    { name: "Frank", age: 18 },
    { name: "Grace", age: 55 },
    { name: "Ceidi", age: 20 },
    { name: "Ivan", age: 25 },
    { name: "Budy", age: 17 },
  ];

  const isTeenager = (person) => person.age >= 10 && person.age <= 20;
  const firstTeenager = people.find(isTeenager);
  const allTeenagers = people.filter(isTeenager);
  const everyTeenager = people.every(isTeenager);
  const anyTeenager = people.some(isTeenager);
  const sortByName = [...people].sort((a, b) => a.name.localeCompare(b.name));
  const sortByAgeDesc = [...people].sort((a, b) => b.age - a.age);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách tất cả mọi người</h2>
      <ul>
        {people.map((person) => (
          <li key={person.name}>
            {person.name} - {person.age} years old
          </li>
        ))}
      </ul>

      <hr />
      <h2>First Teenager</h2>
      {firstTeenager ? (
        <p>
          {firstTeenager.name} - {firstTeenager.age} years old
        </p>
      ) : (
        <p>Không tìm thấy teenager</p>
      )}

      <hr />

      <h2>All Teenagers</h2>
      <ul>
        {allTeenagers.map((person) => (
          <li key={person.name}>
            {person.name} - {person.age} years old
          </li>
        ))}
      </ul>

      <hr />

      <h2>Every Person is Teenager?</h2>
      <p>{everyTeenager ? "True" : "False"}</p>

      <hr />

      <h2>Any Person is Teenager?</h2>
      <p>{anyTeenager ? "True" : "False"}</p>
      <hr />
      <h2>Danh sách sắp xếp theo Tên tăng dần</h2>
      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          width: "500px",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        <thead style={{ backgroundColor: "#f2f2f2" }}>
          <tr>
            <th>STT</th>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {sortByName.map((person, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{person.name}</td>
              <td>{person.age}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* BẢNG 2 */}
      <h2>Danh sách sắp xếp theo Tuổi giảm dần</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          width: "500px",
          textAlign: "center",
        }}
      >
        <thead style={{ backgroundColor: "#f2f2f2" }}>
          <tr>
            <th>STT</th>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {sortByAgeDesc.map((person, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{person.name}</td>
              <td>{person.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListPerson;
