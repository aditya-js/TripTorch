import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
//import Explore from "./pages/Explore";
import Restaurants from "./pages/Restaurants";
//import PlaceDetails from "./pages/PlaceDetail";
import Itinerary from "./pages/ItineryPlanner";
import AvoidList from "./pages/AvoidList";
import GuideChat from "./pages/GuideChat";
import Favorites from "./pages/Favorite";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import TabBar from "./components/TabBar";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-primary text-secondary">
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/explore" element={<Explore />} /> */}
          <Route path="/restaurants" element={<Restaurants />} />
          {/* <Route path="/place/:id" element={<PlaceDetails />} /> */}
          <Route path="/itinerary" element={<Itinerary />} />
          <Route path="/avoid" element={<AvoidList />} />
          <Route path="/guide" element={<GuideChat />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <TabBar />
    </div>
  );
}
