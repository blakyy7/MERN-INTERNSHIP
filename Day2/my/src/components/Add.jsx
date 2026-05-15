import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

const Add = () => {
  return (
    <Box
      component="form"
      sx={{
        backgroundColor: '#e3f2fd', // light blue background
        padding: 3,
        borderRadius: 2,
        '& .MuiTextField-root': { m: 1, width: '25ch' }
      }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          required
          label="Product ID"
        />
        <TextField
          required
          label="Product Name"
        />
        <TextField
          required
          label="Rating"
        />
      </div>

      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <Button
          sx={{ backgroundColor: '#f9f9f9', color: '#000' }}
        >
          Action:
        </Button>

        <Button
          variant="contained"
          sx={{ backgroundColor: '#00ff08', '&:hover': { backgroundColor: '#42a5f5' } }}
        >
          submit
        </Button> <Button
          variant="contained"
          sx={{ backgroundColor: '#ff0000', '&:hover': { backgroundColor: '#42a5f5' } }}
        >
          Not Now...
        </Button>
      </Stack>
    </Box>
  )
}

export default Add


