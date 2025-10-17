function ToDoList() {
    const tasks = ["Learn React", "Build a project", "Read Documentation"];
    return (
        <div>
            <ul>
                {tasks.map((task, index) => (
                    <li className="todo-item" key={index}>{task}</li>
                ))}
            </ul>
        </div>
    );
}


export default ToDoList;