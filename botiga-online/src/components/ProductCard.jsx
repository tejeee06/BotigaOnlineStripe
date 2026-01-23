import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
  Box,
  Chip
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import VisibilityIcon from '@mui/icons-material/Visibility';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  
  if (!product) {
    return (
      <Card sx={{ p: 3, textAlign: 'center' }}>
        <Typography>Producto no disponible</Typography>
      </Card>
    );
  }

  const { id, name, price, image, description, category, stock } = product;
  const safePrice = price || 0;
  const safeName = name || 'Producto sin nombre';
  const safeImage = image || 'https://via.placeholder.com/300';
  const safeDescription = description || 'Sin descripción disponible';
  const safeCategory = category || 'General';
  const safeStock = stock || 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <Card className="product-card" sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }
    }}>
      <CardMedia
        component="img"
        height="200"
        image={safeImage}
        alt={safeName}
        sx={{ 
          objectFit: 'cover',
          transition: 'transform 0.5s',
          '&:hover': {
            transform: 'scale(1.05)'
          }
        }}
      />
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography 
            gutterBottom 
            variant="h6" 
            component="div" 
            sx={{ 
              fontWeight: 700,
              color: '#2d3748',
              lineHeight: 1.3
            }}
          >
            {safeName}
          </Typography>
          <Chip 
            label={safeCategory} 
            size="small"
            sx={{ 
              backgroundColor: 'rgba(102, 126, 234, 0.1)',
              color: '#667eea',
              fontWeight: 600,
              fontSize: '0.7rem'
            }}
          />
        </Box>
        <Typography 
          variant="body2" 
          color="text.secondary" 
          sx={{
            mb: 3,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.6
          }}
        >
          {safeDescription}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#2d3748' }}>
            {safePrice.toFixed(2)}€
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
            Stock: {safeStock}
          </Typography>
        </Box>
      </CardContent>
      <CardActions sx={{ p: 3, pt: 0, gap: 1 }}>
        <Button
          variant="contained"
          fullWidth
          startIcon={<AddShoppingCartIcon />}
          onClick={handleAddToCart}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
              transform: 'translateY(-2px)'
            }
          }}
        >
          Añadir
        </Button>
        <Button
          variant="outlined"
          fullWidth
          component={Link}
          to={`/product/${id}`}
          startIcon={<VisibilityIcon />}
          sx={{
            borderColor: '#e2e8f0',
            color: '#4a5568',
            '&:hover': {
              borderColor: '#667eea',
              backgroundColor: 'rgba(102, 126, 234, 0.04)'
            }
          }}
        >
          Detalles
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;