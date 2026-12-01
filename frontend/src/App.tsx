import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";
import Home from "../pages/Home";
import AddTask from "../pages/AddTask";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add-task" element={<AddTask />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;