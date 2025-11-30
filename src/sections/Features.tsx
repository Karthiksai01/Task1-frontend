import React from "react";
import { Container, Typography, Box } from "@mui/material";
import Grid from "@mui/material/Grid";
import SectionCard from "../components/SectionCard";

export default function Features(){
  return (
    <Box sx={{py:6}}>
      <Container maxWidth="lg">
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <SectionCard title="Nibbh viverra" desc="Sit bibendum donec dolor fames neque vulputate non sit aliquam." />
          </Grid>
          <Grid item xs={12} md={4}>
            <SectionCard title="Cursus amet" desc="Sit bibendum donec dolor fames neque vulputate non sit aliquam." />
          </Grid>
          <Grid item xs={12} md={4}>
            <SectionCard title="Ipsum fermentum" desc="Sit bibendum donec dolor fames neque vulputate non sit aliquam." />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
