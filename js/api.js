
const API_URL = "https://dummyjson.com/todos?limit=10";


export async function getTasks() {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Unable to load tasks");
    }

    const data = await response.json();


    const tasks = data.todos.map(function(item) {

        return {
            id: item.id,
            title: item.todo,
            completed: item.completed
        };

    });

    return tasks;

}