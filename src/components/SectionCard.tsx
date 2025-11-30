import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

type Props = { title: string; desc?: string; image?: string };

export default function SectionCard({ title, desc }: Props) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{mb:1}}>{title}</Typography>
        <Typography variant="body2" color="text.secondary">{desc}</Typography>
      </CardContent>
    </Card>
  );
}
