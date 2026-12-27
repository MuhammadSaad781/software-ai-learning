function createUser(name,email){
    let name=name;
    let email = email;
    return {
        getName(name){
            return name;

        },
        getEmail(email){
            return email;

        },
        updateEmail(email){
            email=email;
        }

    }

}