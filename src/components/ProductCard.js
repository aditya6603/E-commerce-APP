import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Button,
} from "@mui/material";

function ProductCard({ product, onViewDetails, onAddToCart }) {
  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        flexGrow: 1,
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.title}
        sx={{
          height: 200,
          objectFit: "contain",
          backgroundColor: "#f7f7f7",
          p: 2,
        }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="subtitle1"
          fontWeight={600}
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            height: 50,
          }}
        >
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          ${product.price}
        </Typography>
      </CardContent>

      <Box sx={{ display: "flex", gap: 1, px: 2, pb: 2, pt: 0 }}>
        <Button fullWidth variant="contained" onClick={() => onViewDetails(product)}>
          View Details
        </Button>
        <Button fullWidth variant="outlined" onClick={() => onAddToCart(product)}>
          Add to Cart
        </Button>
      </Box>
    </Card>
  );
}

export default ProductCard;
