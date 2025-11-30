import React from "react";
import { Box, Container, Grid, Avatar, Typography, Paper } from "@mui/material";

const reviews = [
  {id:1, org:"Zoomerr", text:"Non risus viverra enim... ", name:"Hellen Jummy", role:"Team Lead"},
  {id:2, org:"Shells", text:"Aliquet ridiculus mi porta ...", name:"Hellena John", role:"Co-founder"},
  {id:3, org:"ArtVenue", text:"A eget sed posuere ...", name:"David Oshodi", role:"Manager"}
];

export default function Testimonials(){
  return (
    <Box sx={{py:8, bgcolor:"#fff6c9"}}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{mb:3}}>Because they love us</Typography>
        <Grid container spacing={3}>
          {reviews.map(r => (
            <Grid item xs={12} md={4} key={r.id}>
              <Paper sx={{p:3, borderRadius:3}}>
                <Typography variant="subtitle1" sx={{fontWeight:700}}>{r.org}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{my:2}}>{r.text}</Typography>
                <Box sx={{display:"flex", alignItems:"center", gap:2}}>
                  <Avatar src={`https://i.pravatar.cc/150?img=${r.id+10}`} />
                  <Box>
                    <Typography variant="body2" sx={{fontWeight:700}}>{r.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{r.role}</Typography>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
