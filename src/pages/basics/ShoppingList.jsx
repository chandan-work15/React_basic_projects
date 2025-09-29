import React, { useState } from 'react'
import Header from "../../components/header";

const ShoppingList = () => {
    const [items, setItems] = useState(["Milk", "Bread", "Almonds"]);
    const [value, setValue] = useState("");

    const addItem = () => {
        if (value.trim() === "") return;
        setItems([...items, value]);
        setValue("");
    }

    return (
        <div>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Shopping List</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4 mx-auto">
                        <div className="card p-3 rounded-4 shadow-lg border-0">
                            <input
                                className="form-control form-control-lg mb-2"
                                type="text"
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                                placeholder="Add item" />
                            <button className="my-2" onClick={addItem}>Add</button>
                            <hr />
                            <ol>
                                {items.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ShoppingList