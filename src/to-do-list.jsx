import { useState } from "react";
function ToDoList(){
    const [NewTask, setNewTask] = useState("")
    const [Tasks, setTasks] = useState([])
    function newtaskhandler(event){
        setNewTask(event.target.value)
    }
    function taskadder(){
        if (NewTask.trim() === "") return;
        setTasks(prevTasks => [...prevTasks, NewTask])
        setNewTask("")
    }
    function upvote(ind){
        const copy = [...Tasks]
        if(ind>0){
            [copy[ind-1], copy[ind]] = [copy[ind], copy[ind-1]]
            setTasks([...copy])
        }
    }
    function downvote(ind){
        const copy = [...Tasks]
        if(ind< Tasks.length-1){
            [copy[ind+1], copy[ind]] = [copy[ind], copy[ind+1]]
            setTasks([...copy])
        }
    }
    function deleter(ind){
        const updated = Tasks.filter((element, index) => index!=ind)
        setTasks(updated)
    }
    return(
    <div id="todolist">
        <h1>To-Do List</h1>
        <div className="inputbar">
            <input type="text" value={NewTask} id="newtask" onChange={newtaskhandler}/>
            <button id="addtask" onClick={taskadder}>Add Task</button>
        </div>
        <ul style={{listStyle: "none"}}>
                {Tasks.map((element, index) => (<li>
                    <div className="taskbox">
                        {element}
                        <div className="buttons">
                            <img src="/up-arrow.png" alt="" id="up" onClick={() => upvote(index)}/>
                            <img src="/downarrow.png" alt="" id="down" onClick={() => downvote(index)}/>
                            <img src="/bin.png" alt="" id="delete" onClick={() => deleter(index)}/>
                        </div>
                        </div></li>))}
        </ul>
    </div>
    )
}
export default ToDoList