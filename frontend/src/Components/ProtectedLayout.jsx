import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./Navbar";
import SideMenu from "./SideMenu";
import RightSide from "./RightSide";
import { BackgroundDoodles } from "./Doodles";

// Checks the login, then shows the page (Outlet) inside the main layout
const ProtectedLayout = () => {
  const token = useSelector((state) => state.auth.token);

  if (!token) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <BackgroundDoodles />
      <Navbar />
      <div className="app-layout">
        <SideMenu />
        <main>
          <Outlet />
        </main>
        <RightSide />
      </div>
    </>
  );
};

export default ProtectedLayout;
