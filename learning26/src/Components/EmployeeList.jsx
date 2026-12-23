export const EmployeeList = (props) => {

    console.log("Employee props : ", props)

    return <div style={{ textAlign:"center" }}>
        <h1>EmployeesList</h1>
        <h1>TITLE = {props.title}</h1>
        <h3>Year = {props.y}</h3>
        <h3>EMployee Name = {props.emp.name}</h3>
        <h3>EMployee POST = {props.emp.post}</h3>
        <h3>Company = {props.company}</h3>
        <button onClick={()=>{props.test()}}>TEST</button>
        <br></br>
        <button onClick={()=>{props.setcompany("INFOSYS")}}>CHANGE</button>
    </div>
} 