import React from "react";  
import { Box, Container, Grid, Typography, Button, Paper } from "@mui/material";
import videoThumb from "../assets/video-thumb.jpg";

export default function WhyJoinUs(){
  return (
    <Box className="section">
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h2">Why join us</Typography>
            <Box component="ul" sx={{pl:3}}>
              <li>Est et in pharetra magna adipiscing</li>
              <li>Tellus arcu sed consequat ac velit</li>
              <li>Ullamcorper ornare in et egestas</li>
            </Box>
            <Button variant="outlined" sx={{mt:2}}>Sign up now</Button>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper sx={{p:2, borderRadius:3, textAlign:"center"}}>
              <img src={videoThumb} alt="video" style={{width:"90%", borderRadius:8}}/>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
