import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import UploadContent from "./pages/UploadContent";
import Feed from "./pages/Feed";

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      {/* same outer box as navbar pill, inset by its border + padding so content lines up with the logo */}
      <main className="mx-auto w-[calc(100%_-_2rem)] max-w-7xl px-[22px] pt-24 sm:px-[26px]">
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/create" element={<UploadContent />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
