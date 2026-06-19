import React from 'react';

import {
  Box,
  Button,
  TextField
} from '@mui/material';

function Form({
  state,
  getTask,
  addTask,
  updateTask
}) {

  return (

    <Box
      component="form"
      onSubmit={
        state.index === -1
          ? addTask
          : updateTask
      }
      sx={{
        display: "flex",
        gap: 2,
        flexDirection: {
          xs: "column",
          sm: "row"
        },
        mb: 4
      }}
    >

      <TextField
        fullWidth
        label="Enter your task"
        variant="outlined"
        onChange={getTask}
        value={state.task}
      />

      {
        state.index === -1 ?

          <Button
            type="submit"
            variant="contained"
            size="large"
          >
            Add
          </Button>

          :

          <Button
            type="submit"
            variant="contained"
            color="warning"
            size="large"
          >
            Update
          </Button>
      }

    </Box>
  );
}

export default Form;