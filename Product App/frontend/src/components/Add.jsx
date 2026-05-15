import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Add = () => {

  const navigate = useNavigate();

  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    productId: "",
    productName: "",
    rating: ""
  });

  const updateValue = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submitInfo = (e) => {
    e.preventDefault();

    axios.post('http://localhost:3000/newproduct', form)
      .then((res) => {

        alert("Product added successfully");

        setSubmitted(true); // change button color

        setForm({
          productId: "",
          productName: "",
          rating: ""
        });

        navigate('/'); // go to main page
      })
      .catch((err) => {
        console.log(err);
        alert("Error adding product");
      });
  };

  const notNow = () => {
    setForm({
      productId: "",
      productName: "",
      rating: ""
    });

    alert("Action cancelled");
  };

  return (
    <Box
      component="form"
      onSubmit={submitInfo}
      sx={{
        backgroundColor: '#e3f2fd',
        padding: 3,
        borderRadius: 2,
        '& .MuiTextField-root': { m: 1, width: '25ch' }
      }}
      noValidate
      autoComplete="off"
    >

      <TextField
        label="Product ID"
        name="productId"
        value={form.productId}
        onChange={updateValue}
      />

      <TextField
        label="Product Name"
        name="productName"
        value={form.productName}
        onChange={updateValue}
      />

      <TextField
        label="Rating"
        name="rating"
        value={form.rating}
        onChange={updateValue}
      />

      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>

        <Button
          variant="contained"
          type="submit"
          sx={{
            backgroundColor: submitted ? 'green' : '#00ff22',
            '&:hover': {
              backgroundColor: submitted ? 'darkgreen' : '#00ff15'
            }
          }}
        >
          Submit
        </Button>

        <Button
          variant="contained"
          color="error"
          onClick={notNow}
        >
          Not Now
        </Button>

      </Stack>

    </Box>
  );
};

export default Add;

