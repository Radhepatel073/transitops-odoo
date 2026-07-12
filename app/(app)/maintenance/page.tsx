import { getMaintenance, getVehicles } from "@/lib/db";
import LogServiceForm from "./LogServiceForm";
import MaintenanceTable from "./MaintenanceTable";

export default function MaintenancePage() {
  const records = getMaintenance();
  const vehicles = getVehicles();

  return (
    <>
      <h1 className="text-lg font-semibold text-slate-900">Maintenance</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <LogServiceForm vehicles={vehicles} />
        <MaintenanceTable records={records} />
      </div>
    </>
  );
}
