import Header from "../components/Header";
import Tabs from "../components/Tabs";
import { Outlet } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto p-6">
        <Header />
        <Tabs />
        
        <Outlet />
      </div>
    </div>
  );
}