import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { lazy, Suspense } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Lazy load pages
const Home = lazy(() => import("./pages/Home"));
const Contact = lazy(() => import("./pages/Contact"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));


function App() {

  const routerLocation = useLocation();

  const currentLocation =
    routerLocation.pathname.split("/")[1] || "syracuse";


  return (
    <>

      <Navbar location={currentLocation} />


      <main className="min-h-screen">

        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center">
              Loading...
            </div>
          }
        >

          <Routes>

            {/* Default */}
            <Route
              path="/"
              element={
                <Navigate
                  to="/syracuse"
                  replace
                />
              }
            />


            {/* Location Contact */}
            <Route
              path="/:location/contact"
              element={<Contact />}
            />


            {/* Location Privacy */}
            <Route
              path="/:location/privacy"
              element={<Privacy />}
            />


            {/* Location Terms */}
            <Route
              path="/:location/terms"
              element={<Terms />}
            />


            {/* Location Home */}
            <Route
              path="/:location"
              element={<Home />}
            />


            {/* Old Terms URL */}
            <Route
              path="/terms"
              element={
                <Navigate
                  to="/syracuse/terms"
                  replace
                />
              }
            />


            {/* Old Privacy URL */}
            <Route
              path="/privacy"
              element={
                <Navigate
                  to="/syracuse/privacy"
                  replace
                />
              }
            />


            {/* Error */}
            <Route
              path="*"
              element={
                <Navigate
                  to="/syracuse"
                  replace
                />
              }
            />


          </Routes>

        </Suspense>

      </main>


      <Footer location={currentLocation} />

    </>
  );
}


export default App;