import React, { useReducer } from "react";

import {
  Box,
  Container,
  Typography
} from "@mui/material";

import Reducer from "./reducer/Reducer";

import Form from "./components/Form";
import TodoList from "./components/TodoList";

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
          dispatch={dispatch}
        />

        <TodoList
          state={state}
          dispatch={dispatch}
        />

      </Box>

    </Container>
  );
}

export default App;