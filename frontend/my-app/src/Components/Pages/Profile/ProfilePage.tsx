import "../../../App.css"
import ProfileCard from "./ProfileCard"
import ProfilePosts from "./ProfilePosts"
import { Post, Posts } from "../../../Types/common"

function ProfilePage() {

    let name : string = "John Doe"
    let desc : string = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    let joinDate : string = "Sept. 2025"

    let test_post : Post = {
        title : "Test title",
        content : "Pretend this says something very important"
    }

    let test_post2 : Post = {
        title : "Test title",
        content : "Pretend this says something very important"
    }

    let test_post3 : Post = {
        title : "Test title",
        content : "Pretend this says something very important"
    }

    let posts : Posts = [test_post, test_post2, test_post3]

    return (
        <div className="ProfilePageDiv">
            <ProfileCard name={name} desc={desc}/>
            <ProfilePosts posts={posts}/>
        </div>
    )
}

export default ProfilePage