import React from "react";
import { Box, Container, Grid, Typography, Paper } from "@mui/material";
import gallery from "../assets/gallery.jpg";
import mapImg from "../assets/world-map.jpg";

export default function GrowCollection(){
  return (
    <Box className="section" sx={{pt:0}}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h2">Grow your collection</Typography>
            <Typography variant="body1" color="text.secondary" sx={{mb:2}}>
              Curate and showcase your collectibles with community stats and beautiful visuals.
            </Typography>

            <Box component="ul" sx={{pl:2}}>
              <li>Bilendum tellus</li>
              <li>Crays aget</li>
              <li>Dolor pharetra</li>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{p:2, borderRadius:3}}>
              <img src={gallery} alt="gallery" style={{width:"100%", borderRadius:8}}/>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{mt:6, textAlign:"center"}}>
          <img src={mapImg} alt="map" style={{maxWidth:"100%", borderRadius:8}}/>
          <Typography variant="h3" sx={{mt:2}}>11,658,467 <br/><Typography component="span" color="text.secondary">Shoes Collected</Typography></Typography>
        </Box>
      </Container>
    </Box>
  );
}
