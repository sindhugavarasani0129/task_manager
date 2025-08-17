import {React} from 'react';
import { useState } from 'react';

function myApp() {

const [task, setTask] = useState('');
const [taskList, setTaskList] = useState([]);

const handleChange = (e) => {
    setTask(e.target.value);
}   


const handleSubmit = (e) => {   
    e.preventDefault();
    if (task) {
        setTaskList([...taskList, task]);
        setTask('');
    }
}

  return (
    <>
        <h1>Task Manager</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" value={task} onChange={handleChange} placeholder="Add a new task" />
            <button type="submit">Add Task</button>
        </form>
        
    </>
  )

}

export default myApp;