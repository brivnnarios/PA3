import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import SignUp from "./SignUp";
import SignIn from "./SignIn";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/signup" element={<SignUp />} />

                <Route path="/signin" element={<SignIn />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;