import React from "react";
import { BrowserRouter, Route } from "react-router-dom";
import VehiclesPage from "./vehicles-page/vehicles-page.component.js";

export default function Root(props) {
  return (
    <BrowserRouter>
      <Route path="/vehicles" component={VehiclesPage} />
    </BrowserRouter>
  );
}
