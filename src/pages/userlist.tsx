import React from "react";
import Userdetails from "./usercard";

export interface User{//exporting interface for reuse
    id: number;
    name: string;
    email: string;
    age: number;
}
interface UserlistProps{//interface created for props
    users: User[];//array of users
}
const Userlist: React.FC<UserlistProps> = ({ users }) => {//props destructured
     if (users.length === 0) return <p>No users yet.</p>;
     
    return (
        <div style={{backgroundColor:"blueviolet", width:"30rem"}}>
            {users.map((user) => (  
                 

                <Userdetails key={user.id} id={user.id} name={user.name} email={user.email} age={user.age} />
                 

            ))}
        </div>
    );
}
export default Userlist;
