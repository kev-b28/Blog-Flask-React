import { useEffect } from 'react';
import axios, { AxiosError } from "axios"

function HomePage() {

    // useEffect(() => {
    //     axios.get(`${process.env.REACT_APP_API_URL}/profile/${username}`).then((response) => {
    //         setProfile(response.data)
    //     }).catch((error : AxiosError) => {
    //         setRequestFailed(true)
    //         setErrorStatus(error.status!)
    //     })
    // }, [])

    useEffect(() => {
        axios.get(`${process.env.REACT_APP_API_URL}`).then((response) => {

        }).catch((error : AxiosError) => {

        })
    })

    return (
        <h1>
            This is the home page.
        </h1>
    )
}

export default HomePage