import { useMemo } from "react";

function Dashboard() {
  const totalBuildings = useMemo(() => {
    return 20;
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <h3>
        Total Buildings :
        {totalBuildings}
      </h3>
    </div>
  );
}

export default Dashboard;