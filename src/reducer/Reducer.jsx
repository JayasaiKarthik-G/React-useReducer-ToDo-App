// reducer/Reducer.jsx

import React from 'react'

function Reducer(state, action) {

  // GET INPUT VALUE
  if (action.type === "GET") {

    return {
      ...state,
      task: action.payload
    };
  }

  // ADD TASK
  if (action.type === "ADD") {

    let newTask = state.task.trim();

    // EMPTY VALIDATION
    if (newTask === "") {
      alert("Task field cannot be empty");
      return state;
    }

    // MIN LENGTH VALIDATION
    if (newTask.length < 5) {
      alert("Task must contain minimum 5 characters");
      return state;
    }

    // DUPLICATE VALIDATION
    let alreadyExists = state.list.some((item) => {
      return item.toLowerCase() === newTask.toLowerCase();
    });

    if (alreadyExists) {
      alert("Task already exists");
      return state;
    }

    let newList = [...state.list, newTask];

    return {
      ...state,
      list: newList,
      task: ""
    };
  }

  // EDIT TASK
  if (action.type === "EDIT") {

    let updatedIndex = action.payload;

    return {
      ...state,
      index: updatedIndex,
      task: state.list[updatedIndex]
    };
  }

  // UPDATE TASK
  if (action.type === "UPDATE") {

    let updatedTask = state.task.trim();

    // EMPTY VALIDATION
    if (updatedTask === "") {
      alert("Task field cannot be empty");
      return state;
    }

    // MIN LENGTH VALIDATION
    if (updatedTask.length < 5) {
      alert("Task must contain minimum 5 characters");
      return state;
    }

    // DUPLICATE VALIDATION
    let alreadyExists = state.list.some((item, ind) => {
      return (
        item.toLowerCase() === updatedTask.toLowerCase()
        &&
        ind !== state.index
      );
    });

    if (alreadyExists) {
      alert("Task already exists");
      return state;
    }

    let updatedList = [...state.list];

    updatedList[state.index] = updatedTask;

    return {
      ...state,
      list: updatedList,
      task: "",
      index: -1
    };
  }

  // DELETE TASK
  if (action.type === "DEL") {

    let newList = state.list.filter((item, ind) => {
      return action.payload !== ind;
    });

    return {
      ...state,
      list: newList
    };
  }

  return state;
}

export default Reducer