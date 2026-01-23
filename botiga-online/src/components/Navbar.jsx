import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Badge, 
  IconButton, 
  Container,
  Box
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StoreIcon from '@mui/icons-material/Store';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <AppBar position="sticky" sx={{ 
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
      borderBottom: '1px solid rgba(0, 0, 0, 0.05)'
    }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ py: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <StoreIcon sx={{ 
              mr: 2, 
              color: '#667eea',
              fontSize: 32
            }} />
            <Typography
              variant="h5"
              component={Link}
              to="/"
              sx={{
                fontWeight: 800,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textDecoration: 'none',
                letterSpacing: '-0.5px'
              }}
            >
              TECHSTORE
            </Typography>
          </Box>
          
          <Button 
            component={Link} 
            to="/"
            sx={{ 
              mx: 2, 
              color: '#4a5568',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(102, 126, 234, 0.1)'
              }
            }}
          >
            Inicio
          </Button>
          
          <IconButton 
            component={Link} 
            to="/cart" 
            sx={{ 
              ml: 1,
              backgroundColor: 'rgba(102, 126, 234, 0.1)',
              '&:hover': {
                backgroundColor: 'rgba(102, 126, 234, 0.2)'
              }
            }}
          >
            <Badge 
              badgeContent={cartCount} 
              color="error"
              sx={{
                '& .MuiBadge-badge': {
                  fontSize: '0.75rem',
                  fontWeight: 'bold'
                }
              }}
            >
              <ShoppingCartIcon sx={{ color: '#667eea' }} />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;