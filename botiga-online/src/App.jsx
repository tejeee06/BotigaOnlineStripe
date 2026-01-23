import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';

const Checkout = () => (
  <Container sx={{ py: 10, textAlign: 'center' }}>
    <Typography variant="h3" gutterBottom sx={{ color: '#2d3748', fontWeight: 700 }}>
      Checkout (Próxima entrega)
    </Typography>
    <Typography variant="h6" sx={{ color: '#718096', mb: 4 }}>
      Esta funcionalidad se implementará en la Entrega 3
    </Typography>
    <Button component={Link} to="/" variant="contained" sx={{ mt: 3 }}>
      Volver al inicio
    </Button>
  </Container>
);

const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
      light: '#8a9ef0',
      dark: '#4c63cc',
    },
    secondary: {
      main: '#764ba2',
      light: '#9370b8',
      dark: '#59377a',
    },
    background: {
      default: '#f7fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#2d3748',
      secondary: '#4a5568',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontWeight: 900,
      color: '#2d3748',
    },
    h2: {
      fontWeight: 800,
      color: '#2d3748',
    },
    h3: {
      fontWeight: 700,
      color: '#2d3748',
    },
    h4: {
      fontWeight: 700,
      color: '#2d3748',
    },
    h5: {
      fontWeight: 600,
      color: '#2d3748',
    },
    h6: {
      fontWeight: 600,
      color: '#2d3748',
    },
    body1: {
      color: '#4a5568',
      lineHeight: 1.6,
    },
    body2: {
      color: '#718096',
      lineHeight: 1.6,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 12,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          color: '#2d3748',
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;