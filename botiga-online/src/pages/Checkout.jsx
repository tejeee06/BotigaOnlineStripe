import React, { useState } from 'react';
import { 
  Container, Grid, Paper, Typography, TextField, Button, Box, Divider, Alert 
} from '@mui/material';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { cart, getTotal, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [clientData, setClientData] = useState({
    name: '', email: '', address: '', city: '', cp: ''
  });

  const cardStyle = {
    hidePostalCode: true, 
    style: {
      base: {
        color: "#32325d",
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        fontSmoothing: "antialiased",
        fontSize: "16px",
        lineHeight: "24px",
        "::placeholder": {
          color: "#aab7c4"
        }
      },
      invalid: {
        color: "#fa755a",
        iconColor: "#fa755a"
      }
    }
  };

  const handleInputChange = (e) => {
    setClientData({ ...clientData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!stripe || !elements) {
      setLoading(false);
      return;
    }

    const cardElement = elements.getElement(CardElement);
    
    const result = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      billing_details: {
        name: clientData.name,
        email: clientData.email,
        address: {
          line1: clientData.address,
          postal_code: clientData.cp,
          city: clientData.city
        }
      },
    });

    if (result.error) {
      console.error(result.error);
      setError(result.error.message);
      setLoading(false);
    } else {
      console.log("Pago exitoso:", result.paymentMethod);
      clearCart();
      alert("✅ ¡Pago realizado con éxito! ID: " + result.paymentMethod.id);
      navigate('/');
      setLoading(false);
    }
  };

  if (!cart || cart.length === 0) {
    return (
        <Box sx={{ textAlign: 'center', mt: 8 }}>
            <Typography variant="h4" color="textSecondary">Tu carrito está vacío</Typography>
            <Button variant="contained" onClick={() => navigate('/')} sx={{ mt: 2 }}>Volver a la tienda</Button>
        </Box>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
              📍 Datos de Envío
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField 
                  fullWidth label="Nombre Completo" name="name" required 
                  value={clientData.name} onChange={handleInputChange} 
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Email" name="email" type="email" required 
                  value={clientData.email} onChange={handleInputChange} 
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Teléfono" name="phone" 
                  onChange={handleInputChange} 
                />
              </Grid>
              <Grid item xs={12}>
                <TextField 
                  fullWidth label="Dirección" name="address" required 
                  value={clientData.address} onChange={handleInputChange} 
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Ciudad" name="city" required 
                  value={clientData.city} onChange={handleInputChange} 
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField 
                  fullWidth label="Código Postal" name="cp" required 
                  value={clientData.cp} onChange={handleInputChange} 
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3, bgcolor: '#f8f9fa' }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
              🧾 Resumen del Pedido
            </Typography>

            <Box sx={{ mb: 3, maxHeight: '300px', overflowY: 'auto', pr: 1 }}>
              {cart.map(item => (
                <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>{item.name || item.nom}</Typography>
                      <Typography variant="caption" color="textSecondary">x{item.quantity}</Typography>
                    </Box>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {((item.price || item.preu) * item.quantity).toFixed(2)}€
                    </Typography>
                </Box>
              ))}
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>Total</Typography>
              <Typography variant="h5" color="primary" sx={{ fontWeight: 700 }}>
                {getTotal().toFixed(2)}€
              </Typography>
            </Box>

            <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
              💳 Datos de la Tarjeta
            </Typography>
            <Box sx={{ 
              padding: '16px 12px', 
              border: '1px solid #c4c4c4', 
              borderRadius: '4px', 
              mb: 3, 
              bgcolor: 'white',
              '&:hover': { borderColor: 'black' } 
            }}>
                <CardElement options={cardStyle} />
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Button 
              type="submit" 
              variant="contained" 
              fullWidth 
              size="large"
              disabled={!stripe || loading}
              sx={{ 
                py: 1.5, 
                fontSize: '1.1rem',
                borderRadius: 2,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }}
            >
              {loading ? 'Procesando...' : `Pagar ${getTotal().toFixed(2)}€`}
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </form>
  );
};

const Checkout = () => {
    return (
        <Container sx={{ py: 6 }}>
            <Typography variant="h3" align="center" gutterBottom sx={{ mb: 5, fontWeight: 800, color: '#2d3748' }}>
                Finalizar Compra
            </Typography>
            <Elements stripe={stripePromise}>
                <CheckoutForm />
            </Elements>
        </Container>
    );
};

export default Checkout;