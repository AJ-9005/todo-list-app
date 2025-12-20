import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom"
function ToDoList({ lists, onSubmit, onUpdate }){

    const { id } = useParams();
    const navigate = useNavigate()
    const existingList = lists?.find(l => l.id === Number(id));

    const [NewTask, setNewTask] = useState("")
    const [List, setList] = useState(existingList || {
        title: "",
        body:[]
    })

    function titlechangehandler(event){
        setList(prev => ({...prev, title: event.target.value}))
    }
    function newtaskhandler(event){
        setNewTask(event.target.value)
    }
    function taskadder(){
        if (NewTask.trim() === "") return;
        setList(prev => ({...prev, body: [...prev.body, NewTask]}))
        setNewTask("")
    }
    function upvote(ind){
        setList(prev => {
            const copy = [...prev.body]
            if (ind>0){
                [copy[ind-1], copy[ind]] = [copy[ind], copy[ind-1]]
            }
            return {
                ...prev, body: copy
            }
        })
    }
    function downvote(ind){
        setList(prev => {
            const copy = [...prev.body]
            if (ind < copy.length-1){
                [copy[ind+1], copy[ind]] = [copy[ind], copy[ind+1]]
            }
            return {
                ...prev, body: copy
            }
        })
    }
    function deleter(ind){
        setList(prev => {
            const updated = prev.body.filter((_, index) => index != ind)
            return{
                ...prev,
                body: updated
            }
        })
    }
    function submithandler() {
        if (!List.title.trim() && List.body.length === 0) return;
        if (id){
            onUpdate(List)
        }
        else{
            onSubmit(List);   
            }
        navigate("/");
  }

    return(
    <div id="todolist">
        <input type="text" value={List.title} id="titleoflist" placeholder="List Title" onChange={titlechangehandler}/>
        <div className="inputbar">
            <input type="text" value={NewTask} id="newtask" onChange={newtaskhandler}/>
            <button id="addtask" onClick={taskadder}>Add Task</button>
        </div>
        <ul style={{listStyle: "none"}}>
                {List.body.map((element, index) => (<li>
                    <div className="taskbox">
                        {element}
                        <div className="buttons">
                            <img src="/up-arrow.png" alt="" id="up" onClick={() => upvote(index)}/>
                            <img src="/downarrow.png" alt="" id="down" onClick={() => downvote(index)}/>
                            <img src="/bin.png" alt="" id="delete" onClick={() => deleter(index)}/>
                        </div>
                        </div></li>))}
        </ul>
        <button id="listsubmit" onClick={submithandler}>Submit</button>
    </div>
    )
}
export default ToDoList