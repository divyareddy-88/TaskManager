export function validateTask(title){

    if(title.trim()===""){

        alert("Task title cannot be empty.");

        return false;

    }

    return true;

}