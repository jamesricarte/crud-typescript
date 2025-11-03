import { Routes, Route } from "react-router-dom";
import "./styles/App.css";

import Home from "./pages/Home/Home";
import Edit from "./pages/Edit/Edit";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/task/:id" element={<Edit />}></Route>
    </Routes>
  );
};

export default App;
