import React from 'react';
import { 
  Card, 
  CardMedia, 
  CardContent, 
  CardActions, 
  Typography, 
  Button, 
  Chip, 
  Box 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const nombre = product.nom || product.name || product.nombre || "Producto sin nombre";
  const precio = product.preu || product.price || product.precio || 0;
  const imagen = product.imatge || product.image || product.imagen || "https://via.placeholder.com/300";
  const descripcion = product.descripcio || product.description || product.descripcion || "Sin descripción disponible";
  const categoria = product.categoria || product.category || "General";
  const stock = product.stock !== undefined ? product.stock : 0;
  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart({ ...product, name: nombre, price: precio, image: imagen });
  };

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        position: 'relative',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
        }
      }}
    >
      <Chip 
        label={categoria} 
        size="small"
        sx={{ 
          position: 'absolute', 
          top: 12, 
          right: 12, 
          zIndex: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(4px)',
          fontWeight: 600,
          color: '#667eea'
        }} 
      />

      <CardMedia
        component="img"
        height="220"
        image={imagen}
        alt={nombre}
        sx={{ objectFit: 'cover' }}
      />

      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Typography gutterBottom variant="h6" component="h2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
          {nombre}
        </Typography>
        
        <Typography 
          variant="body2" 
          color="text.secondary" 
          sx={{ 
            mb: 2, 
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            height: '40px'
          }}
        >
          {descripcion}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <Typography variant="h5" color="primary" sx={{ fontWeight: 800 }}>
            {Number(precio).toFixed(2)}€
          </Typography>
          <Typography variant="caption" sx={{ color: stock > 0 ? '#48bb78' : '#f56565', fontWeight: 600 }}>
            {stock > 0 ? `Stock: ${stock}` : 'Agotado'}
          </Typography>
        </Box>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0, justifyContent: 'space-between', gap: 1 }}>
        <Button 
          variant="contained" 
          onClick={handleAddToCart}
          startIcon={<AddShoppingCartIcon />}
          disabled={stock === 0}
          fullWidth
          sx={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: 'none',
            '&:hover': { boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)' }
          }}
        >
          Añadir
        </Button>
        <Button 
          variant="outlined" 
          startIcon={<VisibilityIcon />}
          onClick={() => navigate(`/product/${product.id}`)}
          sx={{ borderColor: '#e2e8f0', color: '#4a5568' }}
        >
          Detalles
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;