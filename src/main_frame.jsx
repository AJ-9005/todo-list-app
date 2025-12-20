import { useNavigate } from "react-router-dom"
function MainFrame({lists}){
    const navigate = useNavigate()
    function newlist(){
        navigate("/list")
    }
    return(<div id="mainframe">
        <h1 id="apptitle">Welcome! Lets get working</h1>
        <button id="newlist" onClick={newlist}>+ Create New List</button>
        <div className="listboxes">
            {lists.map((list, index) => (
                <div className="listbox" key={index} onClick={() => navigate(`/list/${list.id}`)}>
                    <p className="listtitle">{list.title || `Untitled List ${index+1}`}</p>
                        <p className="task">
                            {list.body[0] || "No tasks yet"}
                        </p>
                        <p className="task">
                            {list.body[1] || ""}
                        </p>
                        <p className="task">
                            {list.body[2] || ""}
                        </p>
                </div>
            ))}
        </div>
    </div>)
}
export default MainFrame