const OneUser=(props)=>{
    console.log(props.user);
    return <>
        <h3>{props.user.name}</h3>
        <h4>{props.user.email}</h4>
    </>
    
}
export const getServerSideProps=async(context)=>{
    const {id}=context.params;
    const res=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const user= await res.json();
    console.log(user);
    
    return {
        props:{
            user
        }
    }
}
export default OneUser;