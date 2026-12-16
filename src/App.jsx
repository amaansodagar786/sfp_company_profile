import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import CompanyProfile from "./Pages/CompanyProfile/CompanyProfile";
import CompanyProfilePdf from "./Pages/test/CompanyProfilePdf";





function App() {
  return (
    <Router>
      <div>
        {/* <Navbar /> */}
        <Routes>
          <Route path="/" element={<CompanyProfile />} />
          <Route path="/pdf" element={<CompanyProfilePdf />} />
         



        </Routes>
        {/* <Footer /> */}
      </div>
    </Router>
  );
}

export default App;