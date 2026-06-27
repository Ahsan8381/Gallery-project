import React, { useState, useEffect } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [page, setPage] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=12`,
    );
    setUserData(response.data);
  };

  useEffect(() => {
    getData();
  }, [userData]);

  let printUserData = (
    <h3 className="text-gray-400 text-xs absolute top-1/2 left-1/2">
      Loading...
    </h3>
  );
  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }
  return (
    <div className="bg-black text-white h-screen overflow-auto">
      <div className="flex gap-2 flex-wrap p-4">{printUserData}</div>
      <div className="flex gap-2 justify-center items-center text-black font-sm  text-bold mt-2">
        <button
          onClick={() => {
            setPage(page - 1);
            setUserData([]);
          }}
          className="bg-amber-600 rounded-2xl p-4  cursor-pointer active:scale-95"
        >
          Prev
        </button>
        <h3 className="text-white">Page {page}</h3>
        <button
          onClick={() => {
            setPage(page + 1);
            setUserData([]);
          }}
          className="bg-amber-600 rounded-2xl cursor-pointer p-4 active:scale-95"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
