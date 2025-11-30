import { createTheme } from "@mui/material/styles";

const palette = {
  primary: { main: "#0f1724" }, // dark navy
  secondary: { main: "#F6D365" }, // soft yellow accent
  surface: "#FFFFFF",
  background: "#fbf7ef"
};

const theme = createTheme({
  palette: {
    mode: "light",
    primary: palette.primary,
    secondary: palette.secondary,
    background: { default: palette.background, paper: palette.surface }
  },
  typography: {
    fontFamily: 'Inter, Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: { fontSize: "2.4rem", fontWeight: 800 },
    h2: { fontSize: "1.6rem", fontWeight: 700 },
    body1: { fontSize: "1rem" }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: "none", borderRadius: 10 }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 16, boxShadow: "0 10px 30px rgba(15,23,36,0.08)" }
      }
    }
  }
});

export default theme;
