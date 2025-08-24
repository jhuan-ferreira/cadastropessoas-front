import React, { useState, useEffect, useCallback } from 'react';
import { getPessoas, createPessoa, updatePessoa, deletePessoa } from '../services/pessoaService';
import {
  Container, Typography, Button, Box, CircularProgress, Alert,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, Add as AddIcon } from '@mui/icons-material';
import PessoaFormModal from '../components/PessoaFormModal';
import DeleteConfirmationDialog from '../components/DeleteConfirmationDialog';
import { useAuth } from '../context/AuthContext';


const HomePage = () => {
  const [pessoas, setPessoas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [pessoaToEdit, setPessoaToEdit] = useState(null);
  
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pessoaToDelete, setPessoaToDelete] = useState(null);

  const { logout } = useAuth();

  const loadPessoas = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getPessoas();
      setPessoas(response.data);
    } catch (err) {
      setError('Falha ao carregar a lista de pessoas.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPessoas();
  }, [loadPessoas]);

  const handleOpenModal = (pessoa = null) => {
    setPessoaToEdit(pessoa);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setPessoaToEdit(null);
  };

  const handleSave = async (pessoa) => {
    try {
      if (pessoa.id) {
        await updatePessoa(pessoa.id, pessoa);
      } else {
        await createPessoa(pessoa);
      }
      loadPessoas();
      handleCloseModal();
    } catch (err) {
      setError('Falha ao salvar a pessoa.');
      console.error(err);
    }
  };
  
  const handleOpenDialog = (pessoa) => {
      setPessoaToDelete(pessoa);
      setDialogOpen(true);
  };
  
  const handleCloseDialog = () => {
      setDialogOpen(false);
      setPessoaToDelete(null);
  };

  const handleDelete = async () => {
    if (!pessoaToDelete) return;
    try {
      await deletePessoa(pessoaToDelete.id);
      loadPessoas();
      handleCloseDialog();
    } catch (err) {
      setError('Falha ao excluir a pessoa.');
      console.error(err);
    }
  };
  
  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4" component="h1">
          Cadastro de Pessoas
        </Typography>
        <Box>
            <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={() => handleOpenModal()}>
                Novo Cadastro
            </Button>
            <Button variant="outlined" color="secondary" onClick={logout} sx={{ ml: 2 }}>
                Sair
            </Button>
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nome</TableCell>
                <TableCell>CPF</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Data de Nascimento</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pessoas.map((pessoa) => (
                <TableRow key={pessoa.id}>
                  <TableCell>{pessoa.nome}</TableCell>
                  <TableCell>{pessoa.cpf}</TableCell>
                  <TableCell>{pessoa.email}</TableCell>
                  <TableCell>{new Date(pessoa.dataNascimento).toLocaleDateString()}</TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => handleOpenModal(pessoa)}><EditIcon /></IconButton>
                    <IconButton onClick={() => handleOpenDialog(pessoa)}><DeleteIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <PessoaFormModal
        open={modalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        pessoa={pessoaToEdit}
      />
      
      <DeleteConfirmationDialog 
        open={dialogOpen}
        onClose={handleCloseDialog}
        onConfirm={handleDelete}
        personName={pessoaToDelete?.nome}
      />
    </Container>
  );
};

export default HomePage;