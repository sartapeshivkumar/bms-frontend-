import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosConfig";

function Building() {
  const [buildings, setBuildings] =
    useState([]);

  useEffect(() => {
    getBuildings();
  }, []);

  const getBuildings = async () => {
    const response =
      await axiosInstance.get("/buildings");

    setBuildings(response.data);
  };

  return (
    <div>
      <h2>Buildings</h2>

      {buildings.map((building) => (
        <p key={building.id}>
          {building.buildingName}
        </p>
      ))}
    </div>
  );
}

export default Building;