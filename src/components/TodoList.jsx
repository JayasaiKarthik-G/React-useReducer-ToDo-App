import React from 'react';

import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography
} from '@mui/material';

function TodoList({
  state,
  dispatch
}) {

  if (state.list.length === 0) {

    return (
      <Typography
        variant="h6"
        sx={{
          mt: 5,
          color: "gray",
          fontWeight: "bold",
          textAlign: "center"
        }}
      >
        No Tasks Available
      </Typography>
    );
  }

  return (
    <Stack spacing={3}>
      {
        state.list.map((item, ind) => {
          return (
            <Card
              key={ind}
              sx={{
                borderRadius: 3,
                transition: "0.3s",

                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 6
                }
              }}
            >
              <CardContent>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 2,

                    flexDirection: {
                      xs: "column",
                      sm: "row"
                    }
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      wordBreak: "break-word",
                      fontSize: "1rem"
                    }}
                  >
                    {item}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      width: {
                        xs: "100%",
                        sm: "auto"
                      }
                    }}
                  >
                    <Button
                      fullWidth
                      variant="contained"
                      color="warning"
                      onClick={() => {
                        dispatch({
                          type: "EDIT",
                          payload: ind
                        });
                      }}
                    >
                      Edit
                    </Button>

                    <Button
                      fullWidth
                      variant="contained"
                      color="error"
                      onClick={() => {
                        dispatch({
                          type: "DEL",
                          payload: ind
                        });
                      }}
                    >
                      Delete
                    </Button>

                  </Box>

                </Box>

              </CardContent>
              
            </Card>
          );
        })
      }
    </Stack>
  );
}

export default TodoList;