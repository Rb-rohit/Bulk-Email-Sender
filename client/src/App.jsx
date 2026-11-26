import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ComposePage from "./pages/ComposePage";
import PreviewPage from "./pages/PreviewPage";
import SendPage from "./pages/SendPage";
import TrackingPage from "./pages/TrackingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CampaignHistoryPage from "./pages/CampaignHistoryPage";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<ComposePage />} />
            <Route path="preview" element={<PreviewPage />} />
            <Route path="send" element={<SendPage />} />
            <Route path="tracking" element={<TrackingPage />} />
            <Route path="history" element={<CampaignHistoryPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
