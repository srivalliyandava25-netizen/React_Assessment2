import React, { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState([]);
  const [debounce, setDebounce] = useState("");
  const [search, setSearch] = useState("");
  const [isloading, setIsloading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getUser() {
      try {
        setIsloading(true);

        const res = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!res.ok) throw new Error("Error");

        const data = await res.json();

        setUser(data);
      } catch (err) {
        setError(true);
      } finally {
        setIsloading(false);
      }
    }

    getUser();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounce(search);
    }, 1000);

    return () => clearTimeout(timer);
  }, [search]);

  const filteredUsers = user.filter((item) =>
    item.name.toLowerCase().includes(debounce.toLowerCase())
  );

  if (isloading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>Error occurred</h1>;
  }

  return (
    <>
      <h1>Search Application</h1>

      <input
        type="text"
        placeholder="type...."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        {filteredUsers.map((item) => (
          <div key={item.id}>
            <p>Name: {item.name}</p>
            <p>Email: {item.email}</p>
            <p>Phone: {item.phone}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;