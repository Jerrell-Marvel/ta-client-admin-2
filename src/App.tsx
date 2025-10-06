import { Route, Routes, useLocation } from "react-router-dom";

import TambahGuruPage from "./pages/guru/tambah-guru";
import DisplayGuruPage from "./pages/guru/display-guru";
import EditGuruPage from "./pages/guru/edit-guru";
import DisplayMuridPage from "./pages/siswa/display-murid";
import TambahMuridPage from "./pages/siswa/tambah-murid";
import EditMuridPage from "./pages/siswa/edit-murid";
import DisplayKelasPage from "./pages/kelas/display-kelas";
import TambahKelasPage from "./pages/kelas/tambah-kelas";
import Study from "./pages/kelas/study";
import EditKelasPage from "./pages/kelas/edit-kelas";
import DisplayKelas2Page from "./pages/kelas/display-kelas2";
import DisplayGuru2Page from "./pages/guru/display-guru2";
import DisplayMurid2Page from "./pages/siswa/display-siswa2";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import HomePage from "./pages/Home";
import { Bounce, ToastContainer } from "react-toastify";

function App() {
  const location = useLocation();

  const excludeNavbar = ["/login"];
  const showNavbar = !excludeNavbar.includes(location.pathname);

  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      {showNavbar && <Navbar />}
      <div className="px-6 pb-2">
        <Routes>
          {/* Home */}
          <Route
            element={<HomePage />}
            path="/"
          />
          <Route
            element={<Login />}
            path="/login"
          />
          {/* Guru */}
          <Route
            element={<DisplayGuru2Page />}
            path="/guru"
          />
          <Route
            element={<TambahGuruPage />}
            path="/guru/tambah"
          />

          <Route
            element={<EditGuruPage />}
            path="/guru/edit/:idGuru"
          />

          {/* Murid */}
          <Route
            element={<DisplayMurid2Page />}
            path="/murid"
          />

          <Route
            element={<TambahMuridPage />}
            path="/murid/tambah"
          />

          <Route
            element={<EditMuridPage />}
            path="/murid/edit/:idMurid"
          />

          {/* Kelas */}
          <Route
            element={<DisplayKelas2Page />}
            path="/kelas"
          />

          <Route
            element={<TambahKelasPage />}
            path="/kelas/tambah"
          />

          <Route
            element={<EditKelasPage />}
            path="/kelas/edit/:idKelas"
          />

          <Route
            element={<Study />}
            path="/study"
          />
        </Routes>
      </div>
    </>
  );
}

export default App;
