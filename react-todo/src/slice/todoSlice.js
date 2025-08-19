import { createSlice } from "@reduxjs/toolkit"
import React from 'react'

const todoSlice = createSlice({
    name: 'todos',
    initialState: [],
    reducers: {
        addTodo: (state, action) => {
            state.push({
                id: Date.now(),
                text: action.payload,
                completed: false,
            });
        },
        removeTodo: (state, action) => {
            return state.filter(todo => todo.id !== action.payload);
        },
        toggleTodo: (state, action) => {
            return state.map((todo) => todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo);
        },
        editTodo:(state, action)=>{
            // console.log(action);{type: 'todos/editTodo', payload: {…}}
            return state.map((todo) => todo.id === action.payload.id ? { ...todo, text: action.payload.newText } : todo);
        }
    }

})


export const { addTodo, removeTodo, toggleTodo, editTodo } = todoSlice.actions;
export default todoSlice.reducer;
