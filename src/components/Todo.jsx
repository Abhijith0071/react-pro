import React, { useState } from 'react'

function Todo() {
    const [todo,setTodo] = useState([])
    const [addtask,setAddtask] = useState("")
    const [editIndex,setEditIndex] = useState(-1)

    function handleAddTask(){
        if (addtask.trim()!==""){
            if (editIndex===-1){
                setTodo([...todo, addtask])
            }else{
                const editTodo=[...todo]
                editTodo[editIndex]=addtask
                setTodo(editTodo)
                setEditIndex(-1)
            }
            setAddtask("")
        }
    }
    console.log(todo);

    function handleDelete(index){
        const deleteTodo=[...todo]
        deleteTodo.splice(index,1)
        setTodo(deleteTodo)
    }
    function handleEdit(index){
        setEditIndex(index)
        setAddtask(todo[index])
    }
  return (
    <div>
        <input type="text" value={addtask} onChange={e=>setAddtask(e.target.value)}/>
        <button onClick={handleAddTask}>
            {
                editIndex === -1 ? "Add Task" :  "Update Task"
            }
        </button>
        <ul>
            {
                todo.map((task,index) =>
                    <li key={index}>
                        {task}{"   "}
                        <button onClick={() => handleEdit(index)}>Edit</button>
                        <button onClick={() => handleDelete(index)}>Delete</button>
                    </li>
                )
            }
   </ul>     
    </div>
  )
}

export default Todo