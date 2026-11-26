import { NavLink } from "react-router-dom";

export default function Tabs() {
  return (
    <div className="flex gap-3 mb-6">
      <NavLink to="/dashboard">Compose</NavLink>
      <NavLink to="/dashboard/preview">Preview</NavLink>
      <NavLink to="/dashboard/send">Send</NavLink>
      <NavLink to="/dashboard/tracking">Tracking</NavLink>
      <NavLink to="/dashboard/history">History</NavLink>
    </div>
  );
}
