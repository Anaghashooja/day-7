
 
interface UsercardProps{//interface created for props
    id: number;
    name: string;
    email: string;
    age: number;
}
function Userdetails({name,email,age}:UsercardProps){//props destructured, matching the interface
    return (
        <div className="card" style={{ width: '30rem'}}>
            <div className="card-body"> 
                <h5 className="card-title">{name}</h5>
                <p className="card-text">{email}</p>
                <p className="card-text">{age}</p>
            </div>
        </div>
    );

    
}
export default Userdetails;