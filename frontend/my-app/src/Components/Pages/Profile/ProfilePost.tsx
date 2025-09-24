import { Text, Card } from "@mantine/core";
import { Post } from "../../../Types/common";
import "../../../App.css"

function ProfilePost(props : {postData : Post}) {
    // console.log(props.postData)
    return (
        <div className="ProfilePostDiv">
            <Card padding="lg" radius="md" withBorder>
                <Text fw={700}>{props.postData.title}</Text>
                <Text>{props.postData.content}</Text>
            </Card>
        </div>
    )
}

export default ProfilePost