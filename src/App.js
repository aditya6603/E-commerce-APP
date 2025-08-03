import React from "react";
import {AppBar,Toolbar,Typography,Box,Button,Grid,Card,CardMedia,CardContent,} from "@mui/material";
import ProductList from ".//components/ProductList";

function App() {
  return (
    <>
      {/*  Navbar */}
      <AppBar position="static" sx={{ backgroundColor: "#000" }}>
        <Toolbar sx={{ display: "flex", gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            COLOSHOP
          </Typography>
          <Button color="inherit">Home</Button>
          <Button color="inherit">Shop</Button>
          <Button color="inherit">Contact</Button>
        </Toolbar>
      </AppBar>

      {/*  Hero Banner */}
      <Box
        sx={{
          backgroundImage: "url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: { xs: 300, md: 400 },
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          px: 2,
        }}
      >
        <Box>
          <Typography variant="h3" fontWeight="bold" sx={{ lineHeight: 1.1 }}>
            Get up to 30% Off
          </Typography>
          <Typography variant="h6" sx={{ mt: 1 }}>
            On All New Arrivals
          </Typography>
          <Button
            variant="contained"
            sx={{
              mt: 3,
              backgroundColor: "#e91e63",
              px: 4,
              py: 1.5,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Shop Now
          </Button>
        </Box>
      </Box>

      {/*  Category Cards */}
      <Grid container spacing={3} sx={{ p: { xs: 2, md: 4 }, maxWidth: 1200, mx: "auto" }}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ cursor: "pointer" }}>
            <CardMedia
              component="img"
              height="160"
              image="/women.webp"
              alt="Women's"
            />
            <CardContent>
              <Typography variant="h6" align="center">
                WOMEN'S
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ cursor: "pointer" }}>
            <CardMedia
              component="img"
              height="160"
              image="/pexels-ron-lach-7792648.jpg"
              alt="Accessories"
            />
            <CardContent>
              <Typography variant="h6" align="center">
                ACCESSORIES
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ cursor: "pointer" }}>
            <CardMedia
              component="img"
              height="160"
              image="/men.jpeg"
              alt="Men's"
            />
            <CardContent>
              <Typography variant="h6" align="center">
                MEN'S
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/*  Product List */}
      <Box sx={{ maxWidth: 1200, mx: "auto", mt: 2 }}>
        <ProductList />
      </Box>
    </>
  );
}

export default App;