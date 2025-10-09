import { Card, Skeleton, Text, Divider, Breadcrumbs } from "@mantine/core"
import { IconThumbUp, IconShare3, IconBookmark } from "@tabler/icons-react"
import "../../../App.css"
import { MaybeString } from "../../../Types/common"
import { useMantineTheme } from "@mantine/core";

function ProfileCard(props : {name : MaybeString, desc : MaybeString, username : MaybeString}) {
    const theme = useMantineTheme()

    let displayedName : MaybeString = ""
    let displayedUsername = ""

    // If the user provided their name, display it and their username. Otherwise, display their username
    if (props.name || props.username) {
        if (props.name) {
            displayedName = props.name
            displayedUsername = `(${props.username})`
        }
        else {
            displayedName = props.username
        }
    }

    const likes : number = 12
    const shares : number = 72
    const bookmarks : number = 27

    // Create individual stats to display
    const likesComp = <><Text size="sm" c="dimmed" style={{display:"flex"}}>{likes}<IconThumbUp size={20}/></Text></>
    const sharesComp = <><Text size="sm" c="dimmed" style={{display:"flex"}}>{shares}<IconShare3 size={20}/></Text></>
    const bookmarksComp = <><Text size="sm" c="dimmed" style={{display:"flex"}}>{bookmarks}<IconBookmark size={20}/></Text></>

    return (
        <div className="ProfileCard">
            <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Skeleton height={75} circle/>
                <Text fw={700}>{displayedName} <span style={{color:theme.colors.gray[6], fontSize:'14px'}}>{displayedUsername}</span></Text>
                <div>
                    <Breadcrumbs separator={<span style={{color:theme.colors.gray[6]}}>•</span>}>
                        {likesComp}
                        {sharesComp}
                        {bookmarksComp}
                    </Breadcrumbs>
                </div>
                <Divider/>
                <Text>{props.desc}</Text>
            </Card>
        </div>
    )
}

export default ProfileCard