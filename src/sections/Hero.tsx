import React from "react";
import { Box, Container, Grid, Typography, Button } from "@mui/material";
import heroshoe from"../assets/hero-shoe.png"; // replace with your asset

export default function Hero(){
  return (
    <Box sx={{bgcolor: "#fbf4e6", py: 10}}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h1" sx={{mb:3, color:"#0f1724"}}>Collectible Sneakers</Typography>
            <Typography variant="body1" sx={{mb:3, color:"#334155"}}>
              Sit elit feugiat turpis sed integer integer accumsan turpis. Sed suspendisse nec lorem mauris.
            </Typography>
            <Box sx={{display:"flex", gap:2}}>
              <Button variant="contained">Sign up now</Button>
              <Button variant="text">Watch Demo</Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={6} sx={{textAlign: "center"}}>
            <Box sx={{
              display:"inline-block",
              p:4,
              bgcolor:"#f8ca3a",
              borderRadius: 6,
              transform: "rotate(-5deg)"
            }}>
              <img src={heroshoe} alt="shoe" style={{width: 360}}/>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
