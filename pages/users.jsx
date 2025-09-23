import Link from 'next/link';
import {useState,useEffect} from 'react'
import styles from '../styles/Users.module.css'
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
                    return (<div key={user.id} className={styles.text}>
                    <Link href={`/userDetails/${user.id}/`}>{user.id} {user.username}</Link>
                    </div>
                    );
                })
            }
            
        </>
    )
}
export default Users;