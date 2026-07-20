import React from 'react';

import {
  Box,
  Button,
  TextField
} from '@mui/material';

function Form({
  state,
  dispatch
}) {

  return (

    <Box
      component="form"
      sx={{
        display: "flex",
        gap: 2,
        mb: 4,
        flexDirection: {
          xs: "column",
          sm: "row"
        },
      }}
    >

      <TextField
        fullWidth
        label="Enter your task"
        variant="outlined"
        onChange={(event) => {
          dispatch({
            type: "GET",
            payload: event.target.value
          });
        }}
        value={state.task}
      />

      {
        state.index === -1 
        
        ?

          <Button
            type="submit"
            variant="contained"
            size="large"
            onClick={(event) => {
              event.preventDefault();

              dispatch({
                type: "ADD"
              });
            }}
          >
            Add
          </Button>

        :

          <Button
            type="submit"
            variant="contained"
            color="warning"
            size="large"
            onClick={(event) => {
              event.preventDefault();

              dispatch({
                type: "UPDATE"
              });
            }}
          >
            Update
          </Button>
      }

    </Box>
  );
}

export default Form;