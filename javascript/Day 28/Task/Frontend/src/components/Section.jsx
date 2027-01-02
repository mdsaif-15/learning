import React, { useContext } from 'react';
import { UserDataContext } from '../context/UserContext';

const Section = () => {
    const { users } = useContext(UserDataContext);

    return (
        <div>
            Section:
            {users.map((user) => (
                <div key={user.id}>
                    <h2>Hi.. {user.name}</h2>
                    <p>Your Email is : {user.email}</p>
                    <p>And Password is : {user.password}</p>
                </div>
            ))}
        </div>
    );
};

export default Section;
