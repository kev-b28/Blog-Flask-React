import "../../App.css"
import { Button } from "@mantine/core"
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <div className="Navbar">
            <Link to={"/"}>
                <Button variant="light">Home</Button>
            </Link>
            <Link to={"/profile"}>
                <Button variant="light">Profile</Button>
            </Link>
        </div>
    )
}

export default Navbar