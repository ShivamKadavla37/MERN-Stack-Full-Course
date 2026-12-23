/**
 * MyButton Component
 * - Reusable button component accepting `title`, `class`, and `funName` (click handler) via props.
 * - Uses fallback defaults (`"btn btn-primary"` and `"MY BUTTON"`) when optional props are omitted.
 */
export const MyButton = (props) => {
    return (
        <button onClick={()=>{props.funName()}} className={props.class || "btn btn-primary"}>{props.title || "MY BUTTON"}</button>
    )
}