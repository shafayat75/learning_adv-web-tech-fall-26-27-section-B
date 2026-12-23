import { FEE_PER_MONTH, FormValues } from "../validate";

export type Pass = Pick<FormValues, "fullName" | "studentId" | "route" | "slot" | "months">;

export default function PassCard({ pass, onReset }: { pass: Pass; onReset: () => void }) {
  return (
    <div className="w-full max-w-md rounded-xl border-t-8 border-green-500 bg-white p-6 text-gray-800 shadow-lg">
      <h2 className="mb-4 text-xl font-bold">Transport Pass Confirmed</h2>
      <ul className="space-y-2">
        <li>Name: {pass.fullName}</li>
        <li>Student ID: {pass.studentId}</li>
        <li>Route: {pass.route}</li>
        <li>Pickup slot: {pass.slot}</li>
        <li>Months: {pass.months}</li>
      </ul>
      <p className="mt-4 text-2xl font-bold">Total fee: {FEE_PER_MONTH * Number(pass.months)} Tk</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 w-full rounded-lg bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}
