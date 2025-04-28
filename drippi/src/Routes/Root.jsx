import { Outlet } from "react-router-dom";
import Header from "../Components/Header";
import Layout from "../Components/Layout";

export default function Root() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
