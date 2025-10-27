import React, { useState } from 'react'
import './todo.css'
function TodoNormal() {
    const [todos, setTodos] = useState([]);
    const [todo, setTodo] = useState({ id: "", text: "", completed: false });
    const [editid, setEditid] = useState(null);
    const [editval, setEditval] = useState("");
    const handleadd = () => {
        setTodos([...todos, { ...todo, id: Date.now() }]);
        setTodo({ id: "", text: "", completed: false });
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        if (value.trim()) {
            setTodo({ ...todo, [name]: value });
        }
    }
    const handleDelete = (id) => {
        const newTodos = todos.filter((todo) => todo.id != id);
        setTodos(newTodos);
    }

    const handleEdit = (id) => {
        setEditid(id);
        setEditval(todos.find((todo) => todo.id == id).text);
    }
    const handleSave= ()=>{
        const newTodos = todos.map((todo)=>{
            if(todo.id == editid){
                return {...todo, text: editval}
            } else{
                return todo;
            }
        })
        setTodos(newTodos);
        setEditid(null);
        setEditval("");
    }
    const handleToggle = (id) => {
    //directly modifying state is not a good practice
    const newTodos = todos.map((todo)=>{
        if(todo.id == id){
            return {...todo, completed: !todo.completed}
        } else{
            return todo;
        }
    })

    setTodos(newTodos); 
    }
    return (
        <>

            <div>
                <h1>Todo Normal Component</h1>

                <div className='add-todo'>
                    <input type="text" placeholder='Enter todo...' value={todo.text} onChange={handleChange} name='text' />
                    <button onClick={handleadd}>Add</button>
                </div>
                <div>
                    {
                        todos.length > 0 && todos.map((todo) => {
                            return (
                                <div key={todo.id} className='todo-item'>
                                    {editid != null && editid == todo.id ? <input type='text' name='text' value={editval} onChange={(e) => e.target.value.trim() && setEditval(e.target.value)} /> : <h3>{todo.text} {todo.completed ? "✅": "X"}</h3>}
                                    <button onClick={() => handleDelete(todo.id)}>Delete</button>
                                    <button onClick={() => editid ? handleSave() : handleEdit(todo.id)}>{editid ? "Save" : "Edit"}</button>
                                    <button onClick={()=> handleToggle(todo.id)}>Toggle</button>

                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default TodoNormal