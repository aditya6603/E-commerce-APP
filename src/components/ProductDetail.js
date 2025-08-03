import React from "react";
import { Modal, Box, Typography } from "@mui/material";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function ProductDetail({ open, handleClose, product }) {
  if (!product) return null;

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h6">{product.title}</Typography>
        <Typography variant="body1">{product.description}</Typography>
        <Typography variant="subtitle2">Category: {product.category}</Typography>
        <Typography variant="subtitle2">Rating: {product.rating.rate} ⭐</Typography>
      </Box>
    </Modal>
  );
}

export default ProductDetail;
