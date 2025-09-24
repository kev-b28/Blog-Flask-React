import { useEffect, useState } from "react"
import axios from "axios"
import "../../../App.css"
import ProfileCard from "./ProfileCard"
import ProfilePosts from "./ProfilePosts"
import { Post, Posts, MaybeProfile } from "../../../Types/common"

function ProfilePage() {

    let name : string = "John Doe"
    let desc : string = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    let joinDate : string = "Sept. 2025"

    const [ profile, setProfile ] = useState<MaybeProfile>(undefined)

    // Fetch profile data on page load
    useEffect(() => {
        axios.get(`${process.env.REACT_APP_API_URL}/profile`).then((response) => {
            setProfile(response.data)
        })
    }, [])

    return (
        <div className="ProfilePageDiv">
            <ProfileCard name={name} desc={desc}/>
            <ProfilePosts posts={profile?.posts}/>
        </div>
    )
}

export default ProfilePage