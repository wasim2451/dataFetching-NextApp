export const UserPage=(props)=>{
    console.log("Props",props);
    return(
        <>
            {props?.data.map(user=><li key={user.id}>{user.username}</li>) }
        </>
    );
}
export async function getServerSideProps() {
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