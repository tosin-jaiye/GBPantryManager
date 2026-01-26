import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import AddItemForm from '../src/AddItemForm';
import PantryList from '../src/PantryList';
import PantryHistory from '../src/PantryHistory';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  AppBar,
  Toolbar,
  Container,
  Box,
  IconButton,
} from '@mui/material';
import { ExitToApp as ExitIcon } from '@mui/icons-material';

const Pantry = () => {
  const router = useRouter();
  const [refresh, setRefresh] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const handleAdd = () => {
    setRefresh(!refresh);
  };

  const handleEdit = (item) => {
    setCurrentItem(item);
  };

  const handleCloseForm = () => {
    setCurrentItem(null);
  };

  const handleSignOutClick = () => {
    setOpenDialog(true);
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/auth');
    } catch (error) {
      console.error('Error signing out: ', error);
    } finally {
      setOpenDialog(false);
    }
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
  };

  const toggleHistory = () => {
    console.log('Toggling history:', !showHistory);  // Debug: log toggle action
    setShowHistory(!showHistory);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            GB Pantry Manager
          </Typography>
          <IconButton
            color="inherit"
            onClick={handleSignOutClick}
            edge="end"
            sx={{ ml: 2 }}
            aria-label="sign out"
          >
            <ExitIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        <AddItemForm onAdd={handleAdd} currentItem={currentItem} onClose={handleCloseForm} />
        <PantryList key={refresh} onEdit={handleEdit} />
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Button
            variant="contained"
            color="secondary"
            onClick={toggleHistory}
            size="large"
          >
            {showHistory ? 'Hide History' : 'Show History'}
          </Button>
        </Box>
        {showHistory && <PantryHistory />}
      </Container>

      <Box
        component="footer"
        sx={{
          py: 2,
          px: 2,
          mt: 'auto',
          backgroundColor: 'primary.main',
          color: 'white',
          textAlign: 'center',
        }}
      >
        <Typography variant="body2">
          &copy; {new Date().getFullYear()} GB Pantry Manager
        </Typography>
      </Box>

      <Dialog open={openDialog} onClose={handleDialogClose}>
        <DialogTitle>Confirm Sign Out</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to sign out?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleSignOut} variant="contained" color="error">
            Sign Out
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Pantry;
