import ResourceCard from "./ResourceCard";

function ResourceList(props){
    return(
        <>
            {
                props.resources.map(function(item){
                    return(

                        <ResourceCard
                        key={item.id}
                        resource={item}
                        remove={props.remove}
                        />

                    );
                })
            }
        </>
    );
}

export default ResourceList;