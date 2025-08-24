import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Grid
} from '@mui/material';

const PessoaFormModal = ({ open, onClose, onSave, pessoa }) => {
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    email: '',
    dataNascimento: '',
    sexo: '',
    naturalidade: '',
    nacionalidade: ''
  });

  useEffect(() => {
    if (pessoa) {
      setFormData({
        id: pessoa.id,
        nome: pessoa.nome || '',
        cpf: pessoa.cpf || '',
        email: pessoa.email || '',
        dataNascimento: pessoa.dataNascimento ? new Date(pessoa.dataNascimento).toISOString().split('T')[0] : '',
        sexo: pessoa.sexo || '',
        naturalidade: pessoa.naturalidade || '',
        nacionalidade: pessoa.nacionalidade || ''
      });
    } else {
      setFormData({
        nome: '', cpf: '', email: '', dataNascimento: '',
        sexo: '', naturalidade: '', nacionalidade: ''
      });
    }
  }, [pessoa, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{pessoa ? 'Editar Pessoa' : 'Nova Pessoa'}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField name="nome" label="Nome" value={formData.nome} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField name="cpf" label="CPF" value={formData.cpf} onChange={handleChange} fullWidth required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField name="dataNascimento" label="Data de Nascimento" type="date" value={formData.dataNascimento} onChange={handleChange} fullWidth required InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12}>
              <TextField name="email" label="Email" type="email" value={formData.email} onChange={handleChange} fullWidth />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="contained">Salvar</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default PessoaFormModal;