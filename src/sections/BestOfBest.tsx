import React from "react";
import { Box, Container, Typography, Button, Card, CardContent, CardMedia } from "@mui/material";
import Grid from "@mui/material/Grid";

import b1 from "../assets/b1.jpg";
import b2 from "../assets/b2.jpg";
import b3 from "../assets/b3.jpg";

const items = [
    { id: 1, title: "Title", image: b1 },
    { id: 2, title: "Title", image: b2 },
    { id: 3, title: "Title", image: b3 }
];

export default function BestOfBest() {
    return (
        <Box sx={{ py: 8, bgcolor: "#0f1724", color: "#fff" }}>
            <Container maxWidth="lg">
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                    <Typography variant="h2" sx={{ color: "#fff" }}>The best of the best</Typography>
                    <Button variant="outlined" sx={{ borderColor: "#fff", color: "#fff" }}>Sign up now</Button>
                </Box>

                <Grid container spacing={4}>
                    {items.map(item => (
                        <Grid item xs={12} md={4} key={item.id}>
                            <Card sx={{ bgcolor: "#0b1722", color: "#fff", borderRadius: 4 }}>
                                <CardMedia component="img" height="180" image={item.image} alt={item.title} />
                                <CardContent>
                                    <Typography variant="h6">{item.title}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ color: "rgba(255,255,255,0.7)" }}>
                                        Egestas elit dui scelerisque ut eu purus aliquam vitae.
                                    </Typography>
                                    <Box sx={{ mt: 2 }}>
                                        <Button variant="outlined" sx={{ color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>Buy Now</Button>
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
