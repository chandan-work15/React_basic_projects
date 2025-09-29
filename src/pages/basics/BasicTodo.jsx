import React, { useState } from "react";
import Header from "../../components/header";

const BasicTodo = () => {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);

    const addTodo = () => {
        if (task.trim() === "") return;
        setTodos([...todos, task]);
        setTask("");
    }

    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Todo app</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4 mx-auto">
                        <div className="card p-3 rounded-4 shadow-lg border-0">
                            <input className="form-control form-control-lg mb-2" type="text" value={task} onChange={(e) => setTask(e.target.value)} placeholder="Enter task" />
                            <button className="my-2" onClick={addTodo}>Add</button>
                            <hr />
                            <ol className="text-start">
                                {todos.map((t, index) => (
                                    <li key={index}>{t}</li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BasicTodo