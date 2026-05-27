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

  return (
    <div>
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
    </div>
  );
}

export default ListPerson;