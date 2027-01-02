import {createContext } from "react";

export const UserDataContext = createContext();

const UserContext = ({ children }) => {
    const users = [
        {
            id: 1,
            name: "Saif",
            email: "saif@gmail.com",
            password: "saif#21"
        }, {
            id: 2,
            name: "Digonta",
            email: "digonta@gmail.com",
            password: "digonta@212"
        }
    ];
    const pageInfo = "© 2027 Demi — Demo build · Built with React & Vite · GitHub";
    return (<>
        <UserDataContext.Provider value={{ users, pageInfo }}>
            {children}
        </UserDataContext.Provider>
    </>);
}

export default UserContext;