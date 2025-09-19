import * as React from "react";

import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Products from "./pages/products";
import CreateProduct from "./pages/create-product";

export default function App() {
  return (
    <BrowserRouter>
      <Content />
    </BrowserRouter>
  );
}

const Content = () => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = React.useState(location);
  const [transitionStage, setTransistionStage] = React.useState("fadeIn");

  React.useEffect(() => {
    if (location !== displayLocation) setTransistionStage("fadeOut");
  }, [location, displayLocation]);

  return (
    <div
      className={transitionStage}
      onAnimationEnd={() => {
        if (transitionStage === "fadeOut") {
          setDisplayLocation(location);
          setTransistionStage("fadeIn");
        }
      }}
    >
      <Routes location={displayLocation}>
        <Route path="/" element={<Products />} />
        <Route path="/create" element={<CreateProduct />} />
      </Routes>
    </div>
  );
};
