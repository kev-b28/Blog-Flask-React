import { Card } from "@mantine/core"
import "../../../App.css"
import { MaybePosts } from "../../../Types/common"
import ProfilePost from "./ProfilePost"

function ProfilePosts(props : {posts : MaybePosts}) {
    let listed_posts = null

    if (props.posts) {
        listed_posts = props.posts.map((post) => {
            return <ProfilePost postData={post}/>
        })
    }

    return (
        <div className="ProfilePostsDiv">
            <Card shadow="sm" padding="lg" radius="md" withBorder>
                {listed_posts}
            </Card>
        </div>
    )
}

export default ProfilePosts