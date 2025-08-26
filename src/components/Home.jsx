import { useEffect, useState } from "react";
import data from "../APIS";

function Home(){
    const [userData , setUserData] = useState([])

    useEffect(() => {
        data.then((user) => setUserData(user))
    } , [])

    return (
        <>
        <h3>api calling with react</h3>
        {
            userData.map((user, index) => {
                return (
                <p key={index}>{user.name}</p>
                )
            })
        }

        </>
    )
}

export default Home;