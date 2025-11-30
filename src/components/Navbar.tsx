import React from "react";
import { AppBar, Toolbar, Box, Button, Typography, Container } from "@mui/material";

export default function Navbar(){
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{bgcolor: "transparent", py:2}}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{display: "flex", justifyContent: "space-between"}}>
          <Typography variant="h6" sx={{fontWeight: 800, color: "#8B4513"}}>Collers</Typography>

          <Box sx={{display: "flex", gap: 2, alignItems: "center"}}>
            <Button>Products</Button>
            <Button>Solutions</Button>
            <Button>Pricing</Button>
            <Button>Resources</Button>
            <Button>Log In</Button>
            <Button variant="outlined" sx={{borderRadius: 6}}>Sign up now</Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
