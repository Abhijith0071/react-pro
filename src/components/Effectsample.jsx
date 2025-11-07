import React, { useState, useEffect } from "react";

function EffectSample() {
  const [api, setApi] = useState([]);

  useEffect(() => {
    const fetchApi = () => {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => res.json())
        .then((data) => setApi(data))
        .catch((err) => console.log(err));
    };

    fetchApi();
  }, []);

  return (
    <div>
      {api.map((item) => (
        <div key={item.id}>
          <h3>Id: {item.id}</h3>
          <h3>Title: {item.title}</h3>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default EffectSample;
