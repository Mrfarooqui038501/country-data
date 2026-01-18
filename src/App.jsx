import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CountryDetails from "./pages/CountryDetails";
import Header from "./components/Header";
import { ThemeProvider } from "./context/ThemeContext";
import MuiThemeProvider from "./theme/MuiThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <MuiThemeProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/country/:code" element={<CountryDetails />} />
          </Routes>
        </BrowserRouter>
      </MuiThemeProvider>
    </ThemeProvider>
  );
}

export default App;
