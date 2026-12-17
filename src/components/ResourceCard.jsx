function ResourceCard(props){

    const item=props.resource;
    return(
        <div style={{border:"1px solid gray",padding:"10px",margin:"10px"}}>

            <h3>{item.title}</h3>
            <p>{item.category}</p>
            <a href={item.url}>Visit</a>
            <br/>

            <button onClick={function(){
                props.remove(item.id);
            }}>
                Delete
            </button>

        </div>
    );
}

export default ResourceCard;