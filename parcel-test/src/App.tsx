import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./components/About";
import HomePage from "./components/HomePage";
import './styles.css';

// const About = lazy(() => import("./components/About"));

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={
            // <Suspense fallback={<div>Loading...</div>}>
                <About />
            // </Suspense>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;