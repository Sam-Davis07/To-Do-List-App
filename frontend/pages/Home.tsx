import {useState} from "react";

function Home(){

    const [tasks,setTasks] = useState([
        {id:"1", name:"Complete Assignment", status:"Incomplete"},
        {id:"2", name:"Hello Jii", status:"Completed"},
        {id:"3", name:"Hello Worldddddd", status:"Incomplete"},
    ]);

    return (
        <div className="task-details">
            <h2>Task Details: </h2>
            <ul>
            {tasks.map((task)=>(
                <li key={task.id}>
                    <div>Task Name: {task.name}</div>
                    <div>Task Status: {task.status}</div>
                </li>
            ))}
            </ul>
        </div>
    );
}

export default Home;