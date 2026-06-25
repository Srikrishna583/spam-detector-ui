import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Submission from "./pages/Submission";
import History from "./pages/History";
import Insights from "./pages/Insights";

import "./styles/App.css";

function App() {
  return (
    <>
      <Header />

      <div className="container">

        <Sidebar />

        <div className="content">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/submission" element={<Submission />} />

            <Route path="/history" element={<History />} />

            <Route path="/insights" element={<Insights />} />

          </Routes>

        </div>

      </div>
    </>
  );
}

export default App;