function taskReducer(state,action){
    switch(action.type){
        case "ADD_TASK":
            return [...state,action.payload];

        case "DELETE_TASK":
            return state.filter(function(task){
                return task.id!==action.payload;
            });

        case "UPDATE_TASK":
            return state.map(function(task){
                if(task.id===action.payload.id){
                    return action.payload;
                }
                return task;
            });

        case "TOGGLE_TASK":
            return state.map(function(task){
                if(task.id===action.payload){
                    return {
                        ...task,
                        completed:!task.completed
                    };
                }
                return task;
            });

        default:
            return state;
    }

}

export default taskReducer;