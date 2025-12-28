import { useRouteError } from "react-router";
const Error=()=>{
    const err=useRouteError();
    console.log(err)
    return(
        <>
        <h1>This is Error page</h1>
        <h>{err.status }-{err.statusText}</h>
        </>
    )
}
export default Error;
