import { Route, Routes } from "react-router-dom";
import UploadContent from "./pages/UploadContent";
import Feed from "./pages/Feed";
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<UploadContent />} />
        <Route path="/feed" element={<Feed />} />
      </Routes>
    </div>
  );
};

export default App;
