/**
 * Employee Component (Parent)
 * - Holds `company` state with `useState` and passes data, functions, and state setters down to `<EmployeeList />` via props.
 */
import { useState } from "react"
import { EmployeeList } from "./EmployeeList"

export const Employee = () => {

    const [company, setcompany] = useState("TCS")
    var title = "Emp Managment"
    var year = 2026
    var emp = { id: 101, name: "raj", post: "ceo" }
    
    const test = () => {
        alert("test called in employee component...")
    }

    return <div className="container my-4 text-center">
        <h1 className="mb-4 fw-bold">Employees</h1>
        <EmployeeList
            title={title}
            y={year}
            emp={emp}
            test={test}
            company={company}
            setcompany={setcompany}
        ></EmployeeList>
    </div>
} 