import {useState,useEffect} from 'react'
const Users=()=>{
    const [users,setUsers]=useState(null);
    useEffect(()=>{
        async function fetchData() {
           const res=await fetch('https://jsonplaceholder.typicode.com/users');
           const data=await res.json();
           setUsers(data);
        }
        fetchData();   
    },[]);
    console.log(users);
    if(!users) return <p>Loading ...</p>
    
    return (
        <>
            <h1>Users</h1>
            {
                users && users.map((user)=>{
                    return <li key={user.id}>{user.username}</li>
                })
            }
            
        </>
    )
}
export default Users;