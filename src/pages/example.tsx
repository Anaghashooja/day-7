import type{ FC } from "react";
interface UsercardProps {
  name: string;
  email: string;
}
const Usercard: FC<UsercardProps> = ({ name, email }) => {
    return (
        <div className="card" style={{ width: '18rem', margin: '1rem' }}>
            <div className="card-body"> 
                <h5 className="card-title">{name}</h5>
                <p className="card-text">{email}</p>
            </div>
        </div>
    );
}   
export default Usercard;