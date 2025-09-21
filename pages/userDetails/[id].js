import {useRouter} from 'next/router';
import useSWR from 'swr'
const UserInfoPage=()=>{
    const router=useRouter();
    // console.log(router);
    const {id}=router.query;
    const fetcher=(url)=>fetch(url).then((res)=>res.json());
    const { data:user, error, isLoading } = useSWR(
        `https://jsonplaceholder.typicode.com/users/${id}`, 
        fetcher);
    if(isLoading) return <h1>Loading ...</h1>
    if(error) return <p>Something Wrong happened with data fetching ! </p>
    console.log(user);
    return(
        <>
            {
                user&&(
                    <>
                        <h3>ID : {user.id}</h3>
                        <h3>NAME : {user.name}</h3>
                        <h3>EMAIL : {user.email}</h3>
                        <h3>USER_NAME : {user.username}</h3>
                    </>
                )
            
            }
        </>
    )
}
export default UserInfoPage;
