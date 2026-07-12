import { getVehicles } from "@/lib/db";
import AddVehicleForm from "./AddVehicleForm";
import FleetTable from "./FleetTable";

export default function FleetPage() {
  const vehicles = getVehicles();

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-slate-900">Vehicle Registry</h1>
        <AddVehicleForm />
      </div>

      <p className="text-xs text-red-500">
        Rule: Registration no. must be unique · Retired / In Shop vehicles are hidden from Trip Dispatcher
      </p>

      <FleetTable vehicles={vehicles} />
    </>
  );
}
