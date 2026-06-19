import React, { useReducer } from 'react';

import {
  Box,
  Container,
  Typography
} from '@mui/material';

import Reducer from './reducer/Reducer';

import Form from './components/Form';
import TodoList from './components/TodoList';

function App() {

  const [state, dispatch] = useReducer(Reducer, {
    list: [
      "i want to attend office @10am",
      "i want to eat food @1pm",
      "i want to meet jagannath @2pm",
      "i want to attend class @6pm"
    ],
    task: "",
    index: -1
  });

  // GET INPUT VALUE
  function getTask(event) {

    dispatch({
      type: "GET",
      payload: event.target.value
    });
  }

  // ADD TASK
  function addTask(event) {

    event.preventDefault();

    dispatch({
      type: "ADD"
    });
  }

  // EDIT TASK
  function editTask(index) {

    dispatch({
      type: "EDIT",
      payload: index
    });
  }

  // UPDATE TASK
  function updateTask(event) {

    event.preventDefault();

    dispatch({
      type: "UPDATE"
    });
  }

  // DELETE TASK
  function deleteTask(index) {

    dispatch({
      type: "DEL",
      payload: index
    });
  }

  return (

    <Container maxWidth="md">

      <Box
        sx={{
          minHeight: "100vh",
          py: 5
        }}
      >

        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
          sx={{ mb: 5 }}
        >
          Todo Application
        </Typography>

        <Form
          state={state}
          getTask={getTask}
          addTask={addTask}
          updateTask={updateTask}
        />

        <TodoList
          state={state}
          editTask={editTask}
          deleteTask={deleteTask}
        />

      </Box>

    </Container>
  );
}

export default App;