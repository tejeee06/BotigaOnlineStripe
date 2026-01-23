import React, { useEffect, useState } from 'react';
import { 
  Grid, 
  Container, 
  Typography, 
  Box,
  CircularProgress,
  useTheme,
  useMediaQuery
} from '@mui/material';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../services/productService';

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const data = await getAllProducts();
      setProducts(data);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress color="secondary" />
      </Box>
    );
  }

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
          sx={{ color: '#718096', maxWidth: '600px', mx: 'auto', lineHeight: 1.7 }}
        >
          Tecnología de vanguardia y productos seleccionados directamente desde la nube.
        </Typography>
      </Box>
      
      <Grid container spacing={4}>
        {products.map(product => (
          <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;