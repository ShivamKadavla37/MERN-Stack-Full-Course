/**
 * Table2 Component
 * - Demonstrates reusing `<MyTable />` with a different set of columns and default table styling.
 */
import { MyTable } from "./MyTable"

export const Table2 = () => {

    var cols = ["ID","FirstName","LastName","City","Salary"]

    return (
        <div className="container my-4 text-center">
            <h1 className="mb-3 fw-bold">Table2</h1>

            <MyTable class="table table-striped table-bordered shadow-sm" cols={cols}></MyTable>
        </div>
    )
}   