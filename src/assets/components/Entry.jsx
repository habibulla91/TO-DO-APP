import Task from "./Task";

function Entry({onHandleDelete, task}) {
    
    return (
        <div>
                {task.map(t => (<Task task={t} key={t.id} updateDelete={onHandleDelete}/>))}
            
        </div>
    )
}

export default Entry;
