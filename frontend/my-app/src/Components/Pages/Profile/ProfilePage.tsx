import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios, { AxiosError } from "axios"
import "../../../App.css"
import ProfileCard from "./ProfileCard"
import ProfilePosts from "./ProfilePosts"
import ProfileError from "./ProfileError"
import { MaybeProfile } from "../../../Types/common"
import { jwtDecode } from "jwt-decode";

// TODO: Move to separate file
interface JwtResponse {
    sub : string;
    exp : number;
}

function ProfilePage() {

    let { username } = useParams()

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

    // TODO: Move to separate file
    const decodeToken = () : {username : string, expiration : number} | null => {
        const token = localStorage.getItem("token")
        if (!token) return null

        try {
            const decoded = jwtDecode<JwtResponse>(token)
            return {username : decoded.sub, expiration : decoded.exp}
        } catch {
            return null
        }
    }

    const token = decodeToken()

    return (
        <div className="ProfilePageDiv">
            {/* Make this cleaner, also need to add checks on the server */}
            {(token && token.username === username && token.expiration > Math.floor(Date.now() / 1000)) && (
                <h1>Logged in</h1>
            )}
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