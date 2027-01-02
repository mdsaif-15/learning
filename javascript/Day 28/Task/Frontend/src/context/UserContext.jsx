import { createContext, useState } from "react";
import axios from "axios";

export const UserDataContext = createContext();

const UserContext = ({ children }) => {
    const [users, setUsers] = useState([]);

    const getinfo = async (req, res) => {
        res = await axios.get("http://localhost:3000/data");
        console.log(res)
        setUsers(res.data.data)
    }
    getinfo();

    return (<>
        <UserDataContext.Provider value={{ users }}>
            {children}
        </UserDataContext.Provider>
    </>)
}

export default UserContext;