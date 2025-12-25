import CustomersPage from "./pages/CustomersPage";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";

export default function App() {
  return (
    <>
      <AppBar position="sticky" elevation={0}>
        <Toolbar>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Order Management
          </Typography>
          <Typography sx={{ ml: 2, opacity: 0.8 }}>
            Customers
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <CustomersPage />
      </Container>
    </>
  );
}
