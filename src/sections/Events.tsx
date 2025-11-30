import React from "react";
import { Container, Grid, Typography, Card, CardMedia, CardContent, Button, Box } from "@mui/material";
import e1 from "../assets/event1.jpg";
import e2 from "../assets/event2.jpg";
import e3 from "../assets/event3.jpg";
import e4 from "../assets/event4.jpg";

const events = [
  {id:1, title:"Varius est diam", image:e1},
  {id:2, title:"Diam felis tempus", image:e2},
  {id:3, title:"Vel nulla varius", image:e3},
  {id:4, title:"Amet tristique a", image:e4}
];

export default function Events(){
  return (
    <Box sx={{py:6, bgcolor:"#fff4d9"}}>
      <Container maxWidth="lg">
        <Box sx={{display:"flex", justifyContent:"space-between", mb:2}}>
          <Typography variant="h2">Amazing events</Typography>
          <Button variant="text">Explore Articles →</Button>
        </Box>

        <Grid container spacing={3}>
          {events.map(ev => (
            <Grid item xs={12} sm={6} md={3} key={ev.id}>
              <Card>
                <CardMedia component="img" height="160" image={ev.image} alt={ev.title}/>
                <CardContent>
                  <Typography variant="subtitle1" sx={{fontWeight:700}}>{ev.title}</Typography>
                  <Box sx={{mt:1}}>
                    <Button size="small" variant="outlined">Buy Tickets</Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
