export default function registerValidate(values){
    const errors = {}
    if(!values.name){
        errors.name = 'Name field cannot be empty'
    }
    if(!values.number || values.number < 12){
        errors.number = 'Please provide a valid phone number'
    }
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email) || !values.email) {
        errors.email = 'Please provide a valid email address';
    }
    if(values.password.length < 5 || !values.password){
        errors.password = "Password must be at least 5 characters long";
    }
   
    if(!values.confirmPassword || values.password !== values.confirmPassword){
        errors.cpassword = "Passwords do not match"
    }

    return errors
   
}

export function validation(values){
    const errors = {}
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email) || !values.email) {
        errors.email = 'Please provide a valid email address';
    }
    if(values.password.length < 5 || !values.password){
        errors.password = "Password must be at least 5 characters long";
    }
    /*if(values.confirmPassword && values.confirmPassword !== values.password){
        errors.confirmPassword = "Passwords not match"
    }*/
    return errors;  
   

}

export function confirmPasswordValidation(values){
    const errors = {}
    if(values.password.length < 5 || !values.password || values.confirmPassword.length < 5 || !values.confirmPassword){
        errors.password = "Password must be at least 5 characters long";
    }
    if(values.confirmPassword && values.confirmPassword !== values.password){
        errors.confirmPassword = "Passwords not match"
    }
    return errors;
}


