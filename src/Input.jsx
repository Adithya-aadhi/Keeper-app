export default function Input(props){
    return (
        <textarea 
            type="text" 
            placeholder="enter your notes ... "
            name="note"
            onChange={props.handleChange}
            value={props.notes}></textarea>
    )
}