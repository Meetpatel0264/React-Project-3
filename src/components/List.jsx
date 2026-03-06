import React, { useRef, useState } from "react";

const List = () => {
  const [tasks, setTasks] = useState([]);
  const [update, setUpdate] = useState({});
  const [isEdit, setIsEdit] = useState(false);

  const handleInput = useRef(null);
  const handleslct = useRef(null);


  const handleSubmit = (e) => {
    e.preventDefault();

    const taskText = handleInput.current.value;
    const priority = handleslct.current.value;

    if (taskText.trim() === "") {
      alert("Please enter Any task");
      return;
    }
    if (priority === "Select Priority") {
      alert("Please enter Any Priority");
      return;
    }

    if (isEdit) {
      const updatedTasks = tasks.map((task) =>
        task.id === update.id
          ? { ...task, taskText, priority }
          : task
      );

      setTasks(updatedTasks);
      setIsEdit(false);
      setUpdate({});
    } else {
      const newTask = {
        id: Date.now(),
        taskText,
        priority
      };

      setTasks([...tasks, newTask]);
    }

    handleInput.current.value = "";
    handleslct.current.value = "Select Priority";
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));

    handleInput.current.value = "";
    handleslct.current.value = "Select Priority";
  };

  const edit = (task) => {
    handleInput.current.value = task.taskText;
    handleslct.current.value = task.priority;

    setUpdate(task);
    setIsEdit(true);
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 p-3 todo-bg">
      <div className="card shadow-lg border-0 w-100 todo-box">
        <div className="card-body p-4 text-white">
          <div className="text-center mb-4">
            <h1 className="fw-bold display-6 mb-0">Todo List</h1>
          </div>
          <form className="mb-3" onSubmit={handleSubmit}>
            <div className="input-group">
              <input type="text" ref={handleInput} className="form-control bg-dark text-white border-secondary" placeholder="Enter Your Task" />
              <button type="submit" className="btn btn-gradient text-white px-4">
                {console.log(isEdit)}
                {isEdit ? <i className="fa-solid fa-pen"></i> : <i className="fas fa-plus"></i>}
              </button>
            </div>
            <select ref={handleslct} defaultValue="Select Priority" className="form-select mt-3 bg-dark text-white border-secondary" >
              <option value="Select Priority">Select Priority</option>
              <option value="High Priority">High Priority</option>
              <option value="Medium Priority">Medium Priority</option>
              <option value="Low Priority">Low Priority</option>
            </select>
          </form>
          {tasks.length === 0 ? (
            <div className="text-center py-5 text-secondary">
              <div className="fs-1 mb-2 bounce">
                <i className="fas fa-check-circle"></i>
              </div>
              <p className="mb-0">
                Your to-do list is Empty! Add a task
              </p>
            </div>
          ) : (
            <ul className="list-group">
              {tasks.map((task) => (
                <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center bg-dark text-white border-secondary">
                  <div>
                    <strong>{task.taskText}</strong>
                    <span className="ms-2 badge bg-warning text-dark">
                      {task.priority}
                    </span>
                  </div>
                  <div className="gap-2 d-flex">
                    <button className="btn btn-sm btn-success" onClick={() => edit(task)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => deleteTask(task.id)}>
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default List;