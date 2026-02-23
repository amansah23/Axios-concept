import { useEffect, useState } from "react";
import api from "../api/axios";
import { showError, showInfo, showSuccess } from "../utils/toast";

export default function useUser() {
    const [users, setUser] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchUser() {
            let t;
            setIsLoading(true);
            try {
                showInfo("Fetching users........")
                // without axios -> here we have to confert it to json
                // const response= await fetch(url);
                // const data=await response.json;
                // setUser(data);

                // / with axios -> data automatily converted into json we dont need to have convert it bexouse we already use json in header of api
                const response = await api.get("/users");
                 t = setTimeout(() => {
                    setUser(response.data); //setting
                    console.log(response);
                    showSuccess("User loaded successfully!")
                }, 1000);

            } catch (err) {
                showError("Failed to fetched");
                console.error(err);
            } finally {    //runs always
                setIsLoading(false);
            }

            return (()=>{
                clearInterval(t)
            })

        }

        fetchUser();

    }, []);




    return { users, isLoading };
}
