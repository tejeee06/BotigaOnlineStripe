import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container, Grid, Typography, Button, Box, Paper, IconButton, Divider, Chip, Breadcrumbs, Link as MuiLink, CircularProgress
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import HomeIcon from '@mui/icons-material/Home';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from '../context/CartContext';
import { getProductById } from '../services/productService';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const data = await getProductById(id);
      setProduct(data);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 10)) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (product) addToCart(product, quantity);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress color="secondary" />
      </Box>
    );
  }

  if (!product) {
    return (
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5">Producto no encontrado</Typography>
        <Button onClick={() => navigate('/')} sx={{ mt: 2 }} variant="contained">
          Volver al inicio
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Breadcrumbs sx={{ mb: 4 }}>
        <MuiLink
          component="button"
          variant="body1"
          onClick={() => navigate('/')}
          sx={{ display: 'flex', alignItems: 'center', color: '#667eea', textDecoration: 'none' }}
        >
          <HomeIcon sx={{ mr: 0.5, fontSize: 20 }} />
          Inicio
        </MuiLink>
        <Typography color="text.primary">{product.name || product.nombre}</Typography>
      </Breadcrumbs>

      <Paper elevation={0} sx={{ 
        p: { xs: 3, md: 6 }, 
        borderRadius: 4, 
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)'
      }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            <Box sx={{
              width: '100%', borderRadius: 3, overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)', position: 'relative'
            }}>
              <img
                src={product.image || product.imagen || 'https://via.placeholder.com/400'}
                alt={product.name || product.nombre}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <Chip 
                label={product.category || product.categoria || 'General'} 
                sx={{
                  position: 'absolute', top: 16, right: 16,
                  backgroundColor: 'rgba(102, 126, 234, 0.9)', color: 'white', fontWeight: 'bold'
                }}
              />
            </Box>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h3" component="h1" gutterBottom sx={{ 
                fontWeight: 800, color: '#2d3748', fontSize: { xs: '2rem', md: '2.5rem' }
              }}>
                {product.name || product.nombre}
              </Typography>
              
              <Typography variant="h2" sx={{ 
                color: '#667eea', fontWeight: 900, mb: 4, fontSize: { xs: '2.5rem', md: '3rem' }
              }}>
                {(product.price || product.precio || 0).toFixed(2)}€
              </Typography>
              
              <Divider sx={{ my: 4 }} />
              
              <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8, color: '#4a5568', fontSize: '1.1rem' }}>
                {product.description || product.descripcio || 'Sin descripción'}
              </Typography>
              
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>Cantidad:</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', border: '2px solid #e2e8f0', borderRadius: 3, width: 'fit-content' }}>
                  <IconButton onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                    <RemoveIcon />
                  </IconButton>
                  <Typography variant="h5" sx={{ mx: 4, minWidth: '40px', textAlign: 'center', fontWeight: 700 }}>
                    {quantity}
                  </Typography>
                  <IconButton onClick={() => handleQuantityChange(1)} disabled={quantity >= (product.stock || 10)}>
                    <AddIcon />
                  </IconButton>
                </Box>
                <Typography variant="body2" sx={{ mt: 2, color: '#718096' }}>
                  Disponible: <strong>{product.stock || 10}</strong> unidades
                </Typography>
              </Box>
              
              <Box sx={{ mt: 'auto', display: 'flex', gap: 2 }}>
                <Button
                  variant="contained" size="large"
                  startIcon={<ShoppingCartIcon />}
                  onClick={handleAddToCart}
                  sx={{ 
                    flex: 1, py: 2, borderRadius: 3,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  }}
                >
                  Añadir al Carrito
                </Button>
                <Button
                  variant="outlined" size="large"
                  startIcon={<ArrowBackIcon />}
                  onClick={() => navigate(-1)}
                  sx={{ py: 2, borderRadius: 3, borderColor: '#e2e8f0', color: '#4a5568' }}
                >
                  Volver
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ProductDetail;