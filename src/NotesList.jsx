export default function NotesList(props){
    return (
        <div className="list-container">
            {props.collection.map((data,index)=>
                <div className="list-item" key={index}>
                    <h2 >{data}</h2>
                    <button onClick={()=>props.handleDelete(index)}>🗑️</button>
                </div>)}
        </div>
    );
}