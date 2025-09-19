import { Card } from "@mantine/core"
import "../../../App.css"
import { Posts } from "../../../Types/common"
import ProfilePost from "./ProfilePost"

function ProfilePosts(props : {posts : Posts}) {

    const listed_posts = props.posts.map((post) => {
        return <ProfilePost postData={post}/>
    })

    return (
        <div className="ProfilePostsDiv">
            <Card shadow="sm" padding="lg" radius="md" withBorder>
                {listed_posts}
            </Card>
        </div>
    )
}

export default ProfilePosts