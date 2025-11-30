import React from "react";
import { Box, Container, Grid, Typography, Button } from "@mui/material";

export default function Footer(){
  return (
    <Box sx={{py:8, bgcolor:"#071226", color:"#fff"}}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={3}>
            <Typography variant="h6">Collers</Typography>
            <Typography variant="body2" color="text.secondary">Collect More Sneakers</Typography>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1">Product</Typography>
            <Box component="ul" sx={{pl:0, listStyle:"none"}}>
              <li>Pricing</li>
              <li>Downloads</li>
            </Box>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1">Support</Typography>
            <Box component="ul" sx={{pl:0, listStyle:"none"}}>
              <li>Contact Us</li>
              <li>Docs</li>
            </Box>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1">Get the App</Typography>
            <Button variant="contained" sx={{mt:1}}>App Store</Button>
            <Button variant="contained" sx={{mt:1, ml:1}}>Google Play</Button>
          </Grid>
        </Grid>

        <Box sx={{mt:6, textAlign:"center", color:"rgba(255,255,255,0.6)"}}>
          © {new Date().getFullYear()} Collers • All rights reserved
        </Box>
      </Container>
    </Box>
  );
}
