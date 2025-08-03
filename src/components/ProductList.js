import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import {
  Grid,
  Button,
  Box,
  Container,
} from "@mui/material";
import ProductDetail from "./ProductDetail";
import Cart from "./Cart";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [open, setOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const handleOpen = (product) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <Button variant="contained" sx={{ mb: 2 }} onClick={() => setCartOpen(true)}>
        View Cart ({cart.length})
      </Button>

      <Container sx={{ mt: 4 }}>
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Box sx={{ height: "100%", display: "flex" }}>
                <ProductCard
                product={product}
                onViewDetails={handleOpen}
                onAddToCart={addToCart}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
      <ProductDetail open={open} handleClose={handleClose} product={selectedProduct} />
      <Cart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        removeFromCart={removeFromCart}
      />
    </>
  );
}

export default ProductList;
