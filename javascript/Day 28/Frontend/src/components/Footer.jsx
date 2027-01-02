import React, { useContext } from 'react'
import { UserDataContext } from '../context/UserContext'

const Footer = () => {
    const { pageInfo } = useContext(UserDataContext)
    return (
        <div><p>{pageInfo}</p></div>
    )
}

export default Footer;