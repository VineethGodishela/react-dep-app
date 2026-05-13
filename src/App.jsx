import React, { useEffect, useState } from "react";
import axios from "axios";
export default function App() {
  let [mydata, setData] = useState([]);
  useEffect(() => {
    axios
      .get("https://react-dep-app-1.onrender.com/products")
      .then((res) => {
        // console.log(res.data);
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  });
  return (
    <div>
      <h1>Lets Learn Deployement</h1>
      {mydata.map((cv) => {
        return (
          <div key={cv.id}>
            <h1>Id :{cv.id}</h1>
            <h1>Product Name:{cv.title}</h1>
          </div>
        );
      })}
    </div>
  );
}
