import Button from "./button";
import Input from "./Input";

export default function Form(props){
    return (
        <form className="notes-form" action="submit">
            <Input handleChange={props.handleChange} notes={props.notes}/>
            <Button handleClick={props.handleClick}/>
        </form>
    );
}