import React from 'react'
import Header from "../../components/header";

const list = [
    { rollNo: 1, name: "Rohit" },
    { rollNo: 2, name: "Mohit" },
    { rollNo: 3, name: "Rahul" }
]

const StudentList = () => {
    return (
        <div>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Shopping List</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4 mx-auto">
                        <div className="card p-3 rounded-4 shadow-lg border-0">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Roll No.</th>
                                        <th>Name</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {list.map((student, index) => (
                                        <tr key={index}>
                                            <td>{student.rollNo}</td>
                                            <td>{student.name}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StudentList