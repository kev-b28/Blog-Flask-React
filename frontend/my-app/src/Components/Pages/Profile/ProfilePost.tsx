import { Text, Card } from "@mantine/core";
import { Post } from "../../../Types/common";
import "../../../App.css"
import { Link } from "react-router-dom";
import { useHover } from "@mantine/hooks";
import { useMantineTheme } from "@mantine/core";

function ProfilePost(props : {postData : Post}) {

    const theme = useMantineTheme()
    const { hovered, ref } = useHover()

    return (
        <div className="ProfilePostDiv">
            <Link to={`/post/${props.postData._id.$oid}`} style={{textDecoration: "none"}} ref={ref}>
                <Card padding="lg" radius="md" withBorder style={{backgroundColor:hovered ? theme.colors.blue[0] : ""}}>
                    <Text fw={700}>{props.postData.title}</Text>
                    <Text>{props.postData.content}</Text>
                </Card>
            </Link>
        </div>
    )
}

export default ProfilePost