import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Login from "../pages/login";
import Home from "../pages/home";

export default function AppRoutes() {
  return (
    <Suspense>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Suspense>
  );
}
