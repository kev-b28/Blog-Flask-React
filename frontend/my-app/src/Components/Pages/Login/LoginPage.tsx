import { Button, TextInput } from "@mantine/core"
import { useState } from "react"
import axios, { AxiosError } from "axios";

function LoginPage() {

    const [ username, setUsername ] = useState("")
    const [ password, setPassword ] = useState("")

    const onBlur = (e : React.FocusEvent<HTMLInputElement>) => {
        if (e.target.type === "text") {
            setUsername(e.target.value)
        }
        else {
            setPassword(e.target.value)
        }
    }

    const onSubmit = async () => {
        axios.post(`${process.env.REACT_APP_API_URL}/login`, {username, password}, {withCredentials : true}).then((response) => {
            console.log(response.data)
            localStorage.setItem("token", response.data.access_token);
        }).catch((error : AxiosError) => {
            console.log(error)
        })
    }

    return (
        <div>
            <TextInput type="text" placeholder="Username" onBlur={onBlur}/>
            <TextInput type="password" placeholder="Password" onBlur={onBlur}/>
            <Button onClick={onSubmit} />
        </div>
    )
}

export default LoginPage