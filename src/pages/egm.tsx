import Usercard from "./example";
interface User{
    id: number;
    name: string;
    email: string;
    age: number;
}
interface UserlistProps{
    users: User[];
}
const Userlist: React.FC<UserlistProps> = ({ users }) => {
    return (
        <div>
            {users.map((user) => (  
                <Usercard key={user.id} name={user.name} email={user.email} />
            ))}
        </div>
    );
}
export default Userlist;