import React, { useState } from "react";
import DataTable from "react-data-table-component";

const User = () => {
  const [data, setData] = useState([]);

  const columns = [
    { name: "Name", selector: (row) => row.name },
    { name: "Email", selector: (row) => row.email },
  ];

  const handleButton = async () => {
    try {
      const dataCall = await fetch(
        "http://localhost:3001/api/v1/users/get-user",
        {
          method: "GET",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        }
      );
      if (!dataCall.ok) {
        throw new Error(`HTTP error! status: ${dataCall.status}`);
      }
      const response = await dataCall.json();
      // console.log("Response ::: ", response);
      if (response.success) {
        setData([response.data]); // Wrap object in array for DataTable
      } else {
        throw new Error("Data not fetched");
      }
    } catch (error) {
      console.log("Error message in catch:", error);
    }
  };

  return (
    <>
      <div>
        <DataTable
          title="User List"
          columns={columns}
          data={data}
          pagination
          highlightOnHover
        />
      </div>
      <div>
        <button
          onClick={handleButton}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 mt-3"
        >
          Get User Data
        </button>
      </div>
    </>
  );
};

export default User;
