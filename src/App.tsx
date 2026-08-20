import { Routes, Route } from "react-router-dom";
import TrangChu from "./page/TrangChu";

function App() {
  return (
    <Routes>
      <Route path="/" element={<TrangChu />} />
    </Routes>
  );
}

export default App;