import React from 'react';
import { 
  Grid, 
  Container, 
  Typography, 
  Box,
  useTheme,
  useMediaQuery
} from '@mui/material';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Container maxWidth="xl" sx={{ py: 6 }}>
      <Box sx={{ 
        textAlign: 'center', 
        mb: 8,
        px: isMobile ? 2 : 0
      }}>
        <Typography 
          variant="h2" 
          component="h1" 
          gutterBottom 
          sx={{ 
            fontWeight: 900,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: isMobile ? '2.5rem' : '3.5rem',
            letterSpacing: '-1px',
            lineHeight: 1.1
          }}
        >
          Descubre Nuestros Productos
        </Typography>
        <Typography 
          variant="h6" 
          sx={{ 
            color: '#718096',
            maxWidth: '600px',
            mx: 'auto',
            lineHeight: 1.7
          }}
        >
          Tecnología de vanguardia y productos seleccionados para ofrecerte la mejor experiencia
        </Typography>
      </Box>
      
      <Grid container spacing={4}>
        {products.map(product => (
          <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
      
      <Box sx={{ 
        textAlign: 'center', 
        mt: 10,
        p: 6,
        borderRadius: 4,
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
        border: '1px solid rgba(102, 126, 234, 0.1)'
      }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 700, color: '#2d3748' }}>
          🚀 Envío Gratis en pedidos superiores a 50€
        </Typography>
        <Typography variant="body1" sx={{ color: '#4a5568' }}>
          Más de 10.000 clientes satisfechos • Garantía de 2 años • Soporte 24/7
        </Typography>
      </Box>
    </Container>
  );
};

export default Home;