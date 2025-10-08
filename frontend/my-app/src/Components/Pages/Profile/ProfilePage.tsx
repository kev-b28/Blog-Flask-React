import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios, { AxiosError } from "axios"
import "../../../App.css"
import ProfileCard from "./ProfileCard"
import ProfilePosts from "./ProfilePosts"
import ProfileError from "./ProfileError"
import { MaybeProfile } from "../../../Types/common"

function ProfilePage() {

    let { username } = useParams()

    let name : string = "John Doe"
    let desc : string = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    let joinDate : string = "Sept. 2025"

    const [ profile, setProfile ] = useState<MaybeProfile>(undefined)
    const [ requestFailed, setRequestFailed] = useState<boolean>(false)
    const [ errorStatus, setErrorStatus ] = useState<number>(0)

    // Fetch profile data on page load
    useEffect(() => {
        axios.get(`${process.env.REACT_APP_API_URL}/profile/${username}`).then((response) => {
            setProfile(response.data)
        }).catch((error : AxiosError) => {
            setRequestFailed(true)
            setErrorStatus(error.status!)
        })
    }, [])

    return (
        <div className="ProfilePageDiv">
            {requestFailed ?
                <>
                    <ProfileError errorStatus={errorStatus}/> 
                </>
            : 
                <>
                    <ProfileCard name={profile?.name} desc={profile?.desc} username={profile?.username}/>
                    <ProfilePosts posts={profile?.posts}/>
                </>
            }

        </div>
    )
}

export default ProfilePage