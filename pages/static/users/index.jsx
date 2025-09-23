const UserPage=(props)=>{
    return <>
        <h3>Users Details (SSG)</h3>
        {props?.data.map(user=><li key={user.id}>{user.username}</li>) }
    </>
}

export const getStaticProps=async()=>{
    const res=await fetch('https://jsonplaceholder.typicode.com/users');
    const data=await res.json();
    console.log("Data Fetched Successfully!");
    
    return(
        {
            props:{
                data
            }
        }
    )
}


export default UserPage;
