import { Card, Text, TextInput } from "@mantine/core"
import "../../../App.css"
import { MaybePosts } from "../../../Types/common"
import ProfilePost from "./ProfilePost"
import { IconSearch } from "@tabler/icons-react"
import { ReactEventHandler, useState } from "react"
// import { Link } from "react-router-dom"

function ProfilePosts(props : {posts : MaybePosts}) {
    let listed_posts = null

    const [ search, setSearch ] = useState("")

    if (props.posts) {
        const valid_posts = props.posts.filter((post) => {
            return post.title.toLocaleLowerCase().includes(search)
        })
        listed_posts = valid_posts.map((post) => { // TODO: Change link to post id, and add editing query
            return (
                <ProfilePost postData={post}/>
            )
        })
    }

    // Set search state
    const onSearch = (e : React.FocusEvent<HTMLInputElement>) => {
        setSearch(e.target.value)
    }

    // Blurs the text input when Enter is pressed so that it can run onSearch
    // Credit to michalbundyra for the simple solution: https://github.com/react-hook-form/react-hook-form/issues/4222
    const onEnter = (e : React.KeyboardEvent<HTMLInputElement>) => {
        e.key === "Enter" && e.currentTarget.blur()
    }

    return (
        <div className="ProfilePostsDiv">
            <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Text fw={700}>Posts</Text>
                <TextInput leftSection={<IconSearch/>} placeholder="Search title" onBlur={onSearch} onKeyDown={onEnter}></TextInput>
                {listed_posts}
            </Card>
        </div>
    )
}

export default ProfilePosts