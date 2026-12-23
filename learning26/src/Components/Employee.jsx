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

    return <div style={{ textAlign:"center" }}>
        <h1>Employees</h1>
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