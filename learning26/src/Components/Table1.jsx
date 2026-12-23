/**
 * Table1 Component
 * - Demonstrates reusing `<MyTable />` with custom Bootstrap styling (`table table-dark`) and column headers.
 */
import { MyTable } from "./MyTable"

export const Table1 = () => {

    var cols = ["id","name","age"]

    return (
        <div className="container my-4 text-center">
            <h1 className="mb-3 fw-bold">Table1</h1>

            <MyTable class = "table table-dark table-bordered shadow-sm" cols = {cols}></MyTable>
        </div>
    )
}