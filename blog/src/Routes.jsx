import React from "react";
import { Route, Routes } from "react-router-dom";

const Routes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PR>
            <Home />
          </PR>
        }
      />

      <Route></Route>

      <Route path="admin" element={<Admin />}>
        <Route path="/settings" element />
      </Route>

      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default Routes;
