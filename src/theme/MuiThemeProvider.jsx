import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useTheme } from "../context/ThemeContext";

const MuiThemeProvider = ({ children }) => {
  const { dark } = useTheme();

  const theme = createTheme({
    palette: {
      mode: dark ? "dark" : "light",
      background: {
        default: dark ? "#202c37" : "#fafafa",
        paper: dark ? "#2b3945" : "#ffffff",
      },
      text: {
        primary: dark ? "#ffffff" : "#111517",
      },
    },
    shape: {
      borderRadius: 12,
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default MuiThemeProvider;
