import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/UserList";
import UserForm from "./components/UserForm";
import UserDetails from "./components/UserDetails";
import styles from "./styles/layout.module.css";

function App() {
  return (
    <BrowserRouter>
      <div className={styles.container}>
        <h1 className={styles.heading}>User Management App</h1>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<UserForm />} />
          <Route path="/edit/:id" element={<UserForm />} />
          <Route path="/user/:id" element={<UserDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

