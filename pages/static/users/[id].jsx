
const User=({user})=>{
    return <>
        <h3>User Details of ID : {user.id}</h3>
        <h3>User Name : {user.name}</h3>
    </>
} 

export const getStaticPaths=async()=>{
    const res=await fetch(`https://jsonplaceholder.typicode.com/users`);
    const users=await res.json();
    const paths=users.map(e=>({
        params:{id:`${e.id}`}
    }));
    return {paths,fallback:false};
     // fallback:false ⟶ any path not returned here gives 404
}

export const getStaticProps=async({params})=>{
    const {id}=params;
    const res=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const user= await res.json();
    // console.log(user);
    return {
        props:{user}
    }
}
export default User;