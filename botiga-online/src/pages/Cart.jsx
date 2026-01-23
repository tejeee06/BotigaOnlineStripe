import React from 'react';
import {
  Container, Typography, List, ListItem, ListItemText, IconButton, Button,
  Box, Paper, Divider, Grid, useMediaQuery, useTheme
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  // CORRECCIÓN IMPORTANTE: Usamos 'cart' y 'getTotal' del contexto
  const { cart, removeFromCart, addToCart, getTotal } = useCart();

  // Calculamos totales de forma segura
  const cartTotal = getTotal ? getTotal() : 0;
  const shippingCost = cartTotal > 50 ? 0 : 5.00;
  const total = cartTotal + shippingCost;

  // Si cart es undefined o vacío, mostramos diseño de vacío
  if (!cart || cart.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 10, textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <Box sx={{ fontSize: '5rem', mb: 3 }}>🛒</Box>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, color: '#4a5568' }}>
          Tu carrito está vacío
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: '#718096', maxWidth: '400px' }}>
          ¡Explora nuestros productos y encuentra algo especial!
        </Typography>
        <Button
          variant="contained" size="large" component={Link} to="/"
          sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: 3, px: 4, py: 1.5 }}
        >
          Explorar Productos
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 900, color: '#2d3748', mb: 6, fontSize: isMobile ? '2rem' : '2.5rem' }}>
        🛍️ Mi Carrito
      </Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, background: 'rgba(255, 255, 255, 0.95)' }}>
            <List disablePadding>
              {cart.map(item => {
                 // PROTECCIÓN: Aseguramos que los datos existan para no romper la página
                 const precio = Number(item.price || item.preu || 0);
                 const nombre = item.name || item.nom || "Producto";
                 const imagen = item.image || item.imatge || "https://via.placeholder.com/150";

                 return (
                <React.Fragment key={item.id}>
                  <ListItem sx={{ py: 3, flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', width: isMobile ? '100%' : 'auto', mb: isMobile ? 2 : 0 }}>
                      <img
                        src={imagen} alt={nombre}
                        style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 12, marginRight: 16 }}
                      />
                      <ListItemText
                        primary={<Typography variant="h6" sx={{ fontWeight: 600 }}>{nombre}</Typography>}
                        secondary={`${precio.toFixed(2)}€`}
                        sx={{ flex: 1 }}
                      />
                    </Box>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: isMobile ? '100%' : 'auto' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden', mr: 3 }}>
                        {/* Botón Restar: Usamos addToCart con -1 */}
                        <IconButton size="small" onClick={() => addToCart(item, -1)}>
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography sx={{ mx: 2, minWidth: '20px', textAlign: 'center' }}>
                          {item.quantity}
                        </Typography>
                        {/* Botón Sumar */}
                        <IconButton size="small" onClick={() => addToCart(item, 1)}>
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>
                      
                      <Typography variant="h6" sx={{ minWidth: '80px', textAlign: 'right' }}>
                        {(precio * item.quantity).toFixed(2)}€
                      </Typography>
                      
                      <IconButton onClick={() => removeFromCart(item.id)} color="error" sx={{ ml: 2 }}>
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </ListItem>
                  <Divider />
                </React.Fragment>
              )})} 
            </List>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 4, borderRadius: 3, background: 'rgba(255, 255, 255, 0.95)', position: 'sticky', top: 20 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>Resumen del Pedido</Typography>
            
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography color="text.secondary">Subtotal</Typography>
                <Typography fontWeight={600}>{cartTotal.toFixed(2)}€</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography color="text.secondary">Envío</Typography>
                <Typography fontWeight={600} color={shippingCost === 0 ? 'success.main' : 'inherit'}>
                  {shippingCost === 0 ? 'GRATIS 🎉' : `${shippingCost.toFixed(2)}€`}
                </Typography>
              </Box>
            </Box>
            
            <Divider sx={{ my: 3 }} />
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#667eea' }}>
                {total.toFixed(2)}€
              </Typography>
            </Box>
            
            <Button
              variant="contained" size="large" fullWidth
              component={Link} to="/checkout"
              startIcon={<ShoppingCartCheckoutIcon />}
              sx={{ py: 2, borderRadius: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
            >
              Finalizar Compra
            </Button>
            
            <Button
              variant="text" fullWidth component={Link} to="/"
              sx={{ mt: 2, color: '#667eea' }}
            >
              ← Seguir comprando
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart;