import { Outlet } from "react-router-dom";
import { UserNavbar } from "./UserNavbar";
import { UserFooter } from "./UserFooter";

export const UserLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <UserNavbar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <UserFooter />
    </div>
  );
};
