import React from "react";
import { Container, Grid, Typography, Card, CardMedia, CardContent, Button, Box } from "@mui/material";
import sample1 from "../assets/article1.jpg";
import sample2 from "../assets/article2.jpg";
import sample3 from "../assets/article3.jpg";
import sample4 from "../assets/article4.jpg";

const cards = [
  { id:1, title:"Congue velit risus", desc:"Nunc gravida semper tellus neque condimentum.", image: sample1 },
  { id:2, title:"Ut mauris", desc:"Phasellus venenatis massa blandit.", image: sample2 },
  { id:3, title:"Aliquam tortor nunc", desc:"Los mollis fermentum praesent in elementum.", image: sample3 },
  { id:4, title:"Fusce non morbi", desc:"In sed bibendum metus cursus tellus.", image: sample4 }
];

export default function Articles(){
  return (
    <Box className="section">
      <Container maxWidth="lg">
        <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:3}}>
          <Typography variant="h2">Articles by Collectors</Typography>
          <Button variant="text">More Articles →</Button>
        </Box>

        <Grid container spacing={3}>
          {cards.map(c => (
            <Grid item xs={12} sm={6} md={3} key={c.id}>
              <Card>
                <CardMedia component="img" height="160" image={c.image} alt={c.title} />
                <CardContent>
                  <Typography variant="subtitle1" sx={{fontWeight:700}}>{c.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{c.desc}</Typography>
                  <Box sx={{mt:2}}>
                    <Button size="small">Read article →</Button>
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
