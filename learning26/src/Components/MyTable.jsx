/**
 * MyTable Component
 * - Reusable table header component that dynamically renders column headers from `props.cols`.
 * - Accepts an optional `class` prop with `"table"` as the default Bootstrap class.
 */
export const MyTable = (props) => {
    return (
        <table className={props.class || "table"}>
            <thead>
                <tr>
                    {
                        props.cols.map((c) => { return <th>{c}</th>})
                    }
                </tr>
            </thead>
        </table>
    )
}