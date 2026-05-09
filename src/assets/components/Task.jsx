

function Task({updateDelete, task}) {
    return (
        <div>
            <div className='entity'>
            <div className='con_name'>{task.name}</div>
            <button onClick={() => updateDelete(task.id)} className='dlt'>Delete</button>
            </div>
        </div>
    )
}

export default Task
