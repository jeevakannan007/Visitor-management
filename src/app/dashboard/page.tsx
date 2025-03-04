"use client";
import strings from "../stringFiles/login.json";

export default function Dashboard() {
  return (
    <div className="flex items-center justify-center h-screen">
      <h1 className="font-medium text-sky-500">{strings.dashboard}</h1>
    </div>
  );
}
