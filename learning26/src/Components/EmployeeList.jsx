/**
 * EmployeeList Component (Child)
 * - Receives `title`, `y`, `emp`, `company`, `test`, and `setcompany` via `props` from `<Employee />`.
 * - Demonstrates calling a parent callback (`props.test()`) and updating parent state (`props.setcompany()`).
 */
export const EmployeeList = (props) => {

    console.log("Employee props : ", props)

    return <div className="card shadow-sm p-4 mx-auto text-center" style={{ maxWidth: "500px" }}>
        <h2 className="fw-bold mb-3">EmployeesList</h2>
        <h4 className="text-primary mb-3">TITLE = {props.title}</h4>
        <p className="mb-1"><strong>Year:</strong> {props.y}</p>
        <p className="mb-1"><strong>Employee Name:</strong> {props.emp.name}</p>
        <p className="mb-1"><strong>Employee POST:</strong> {props.emp.post}</p>
        <p className="mb-3"><strong>Company:</strong> <span className="badge bg-info text-dark">{props.company}</span></p>
        <div className="d-flex justify-content-center gap-2">
            <button className="btn btn-primary" onClick={()=>{props.test()}}>TEST</button>
            <button className="btn btn-success" onClick={()=>{props.setcompany("INFOSYS")}}>CHANGE</button>
        </div>
    </div>
} 