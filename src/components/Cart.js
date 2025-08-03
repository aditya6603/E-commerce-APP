import React from "react";
import { Drawer, List, ListItem, ListItemText, Typography, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

function Cart({ open, onClose, cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <div style={{ width: 300, padding: 16 }}>
        <Typography variant="h6">Cart</Typography>
        <List>
          {cartItems.map((item, index) => (
            <ListItem key={index} secondaryAction={
              <IconButton edge="end" onClick={() => removeFromCart(index)}>
                <DeleteIcon />
              </IconButton>
            }>
              <ListItemText primary={item.title} secondary={`$${item.price}`} />
            </ListItem>
          ))}
        </List>
        <Typography variant="subtitle1">Total: ${total.toFixed(2)}</Typography>
      </div>
    </Drawer>
  );
}

export default Cart;