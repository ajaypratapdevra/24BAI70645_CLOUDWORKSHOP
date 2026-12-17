export function validateLogin(email,password){

    if(email.trim()===""){
        return "Enter email";
    }

    if(password.trim()===""){
        return "Enter password";
    }

    return "";
}