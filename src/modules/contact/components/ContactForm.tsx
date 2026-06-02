import { useState } from 'react';
import { Box, Container, Typography, TextField, Button, MenuItem, Paper, Snackbar, Alert } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { getBusinessInfo } from '../../../services/dataService';

const contactSchema = z.object({
  name: z.string().min(2, 'El nombre es requerido'),
  company: z.string().optional(),
  phone: z.string().min(10, 'Ingrese un teléfono válido'),
  email: z.string().email('Ingrese un correo electrónico válido'),
  eventType: z.string().min(1, 'Seleccione un tipo de evento'),
  date: z.string().min(1, 'La fecha es requerida'),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres')
});

type ContactFormData = z.infer<typeof contactSchema>;

const ContactForm = () => {
  const businessInfo = getBusinessInfo();
  const [success, setSuccess] = useState(false);

  const { control, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      company: '',
      phone: '',
      email: '',
      eventType: '',
      date: '',
      message: ''
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulamos un envío
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Datos del formulario:', data);
    setSuccess(true);
    reset();
  };

  return (
    <Box id="contact" sx={{ py: 12, bgcolor: '#141414', position: 'relative' }}>
      <Box 
        sx={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '1px', 
          background: 'linear-gradient(90deg, transparent, rgba(255, 0, 127, 0.5), transparent)' 
        }} 
      />
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h6" sx={{ color: '#FF007F', fontWeight: 700, mb: 1, letterSpacing: 2 }}>
              CONTACTO
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
              Hablemos de tu próximo evento
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              Completa el formulario y nos pondremos en contacto contigo a la brevedad.
            </Typography>
          </Box>

          <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 4, border: '1px solid rgba(255,255,255,0.05)', background: '#0A0A0A' }}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                <Box>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Nombre completo"
                        error={!!errors.name}
                        helperText={errors.name?.message}
                      />
                    )}
                  />
                </Box>
                <Box>
                  <Controller
                    name="company"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Empresa (Opcional)"
                      />
                    )}
                  />
                </Box>
                <Box>
                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Teléfono / WhatsApp"
                        error={!!errors.phone}
                        helperText={errors.phone?.message}
                      />
                    )}
                  />
                </Box>
                <Box>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Correo electrónico"
                        error={!!errors.email}
                        helperText={errors.email?.message}
                      />
                    )}
                  />
                </Box>
                <Box>
                  <Controller
                    name="eventType"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        select
                        fullWidth
                        label="Tipo de evento"
                        error={!!errors.eventType}
                        helperText={errors.eventType?.message}
                      >
                        {businessInfo.eventTypes.map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </Box>
                <Box>
                  <Controller
                    name="date"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        type="date"
                        label="Fecha estimada"
                        slotProps={{ inputLabel: { shrink: true } }}
                        error={!!errors.date}
                        helperText={errors.date?.message}
                      />
                    )}
                  />
                </Box>
                <Box sx={{ gridColumn: '1 / -1' }}>
                  <Controller
                    name="message"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        multiline
                        rows={4}
                        label="Cuéntanos más sobre tu evento"
                        error={!!errors.message}
                        helperText={errors.message?.message}
                      />
                    )}
                  />
                </Box>
                <Box sx={{ gridColumn: '1 / -1' }}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    fullWidth
                    disabled={isSubmitting}
                    endIcon={<Send size={18} />}
                    sx={{ py: 1.5, fontSize: '1.1rem' }}
                  >
                    {isSubmitting ? 'Enviando...' : 'Solicitar Cotización'}
                  </Button>
                </Box>
              </Box>
            </form>
          </Paper>
        </motion.div>
      </Container>
      <Snackbar open={success} autoHideDuration={6000} onClose={() => setSuccess(false)}>
        <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: '100%', bgcolor: '#141414', color: '#fff', '& .MuiAlert-icon': { color: '#00E676' } }}>
          ¡Tu solicitud ha sido enviada con éxito! Nos comunicaremos pronto.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ContactForm;
