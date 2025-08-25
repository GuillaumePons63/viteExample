import {useState} from 'react'



export function TaskList() {
    const [task, setTask] = useState('')
    const [tasks, setTasks] = useState([])

    const addTask = (e) => {
        e.preventDefault()
        setTasks([...tasks,task])
        setTask('')
    }
    


return (
    <section>
        <h2> Ma liste des trucs à faire </h2>
        <form onSubmit={addTask}>
            <input value={task} onChange={(e) => setTask(e.target.value)} />
            <button type="submit" > Ajouter la tache </button>
        </form>
        <ul>
            {tasks.map((task, index)=>{
                return <li key={index}> {task} </li>
            })}
        </ul>
    </section>
)


};









