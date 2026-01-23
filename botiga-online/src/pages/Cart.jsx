import React from 'react';
import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Button,
  Box,
  Paper,
  Divider,
  Grid,
  useMediaQuery,
  useTheme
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
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  const shippingCost = cartTotal > 50 ? 0 : 5.00;
  const total = cartTotal + shippingCost;

  if (cartItems.length === 0) {
    return (
      <Container maxWidth="md" sx={{ 
        py: 10, 
        textAlign: 'center',
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <Box sx={{ 
          fontSize: '5rem', 
          mb: 3,
          color: '#e2e8f0'
        }}>
          🛒
        </Box>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, color: '#4a5568' }}>
          Tu carrito está vacío
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: '#718096', maxWidth: '400px' }}>
          ¡Explora nuestros productos y encuentra algo especial!
        </Typography>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/"
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 3,
            px: 4,
            py: 1.5
          }}
        >
          Explorar Productos
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography 
        variant="h3" 
        gutterBottom 
        sx={{ 
          fontWeight: 900,
          color: '#2d3748',
          mb: 6,
          fontSize: isMobile ? '2rem' : '2.5rem'
        }}
      >
        🛍️ Mi Carrito
      </Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper elevation={0} sx={{ 
            p: 3, 
            borderRadius: 3,
            background: 'rgba(255, 255, 255, 0.95)'
          }}>
            <List disablePadding>
              {cartItems.map(item => (
                <React.Fragment key={item.id}>
                  <ListItem 
                    sx={{ 
                      py: 3,
                      flexDirection: isMobile ? 'column' : 'row',
                      alignItems: isMobile ? 'flex-start' : 'center'
                    }}
                  >
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center',
                      width: isMobile ? '100%' : 'auto',
                      mb: isMobile ? 2 : 0
                    }}>
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ 
                          width: 80, 
                          height: 80, 
                          objectFit: 'cover',
                          borderRadius: 12,
                          marginRight: 16
                        }}
                      />
                      <ListItemText
                        primary={
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {item.name}
                          </Typography>
                        }
                        secondary={`${(item.price || 0).toFixed(2)}€`}
                        sx={{ flex: 1 }}
                      />
                    </Box>
                    
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: isMobile ? '100%' : 'auto'
                    }}>
                      <Box sx={{ 
                        display: 'flex', 
                        alignItems: 'center',
                        border: '1px solid #e2e8f0',
                        borderRadius: 2,
                        overflow: 'hidden',
                        mr: 3
                      }}>
                        <IconButton 
                          size="small" 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography sx={{ mx: 2, minWidth: '20px', textAlign: 'center' }}>
                          {item.quantity}
                        </Typography>
                        <IconButton 
                          size="small" 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>
                      
                      <Typography variant="h6" sx={{ minWidth: '80px', textAlign: 'right' }}>
                        {((item.price || 0) * item.quantity).toFixed(2)}€
                      </Typography>
                      
                      <IconButton 
                        onClick={() => removeFromCart(item.id)} 
                        color="error"
                        sx={{ ml: 2 }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </ListItem>
                  <Divider />
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ 
            p: 4, 
            borderRadius: 3,
            background: 'rgba(255, 255, 255, 0.95)',
            position: 'sticky',
            top: 20
          }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
              Resumen del Pedido
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography color="text.secondary">Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} productos)</Typography>
                <Typography fontWeight={600}>{cartTotal.toFixed(2)}€</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography color="text.secondary">Envío</Typography>
                <Typography fontWeight={600} color={shippingCost === 0 ? 'success.main' : 'inherit'}>
                  {shippingCost === 0 ? 'GRATIS 🎉' : `${shippingCost.toFixed(2)}€`}
                </Typography>
              </Box>
              
              {cartTotal < 50 && (
                <Typography variant="caption" color="success.main" sx={{ display: 'block', mb: 2 }}>
                  ¡Añade {(50 - cartTotal).toFixed(2)}€ más para envío gratis!
                </Typography>
              )}
            </Box>
            
            <Divider sx={{ my: 3 }} />
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#667eea' }}>
                {total.toFixed(2)}€
              </Typography>
            </Box>
            
            <Button
              variant="contained"
              size="large"
              fullWidth
              component={Link}
              to="/checkout"
              startIcon={<ShoppingCartCheckoutIcon />}
              sx={{
                py: 2,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                  transform: 'translateY(-2px)'
                }
              }}
            >
              Finalizar Compra
            </Button>
            
            <Button
              variant="text"
              fullWidth
              component={Link}
              to="/"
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