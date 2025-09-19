import { Card, Skeleton, Text, Divider } from "@mantine/core"
import "../../../App.css"

function ProfileCard(props : {name : string, desc : string}) {
    return (
        <div className="ProfileCard">
            <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Skeleton height={75} circle/>
                <Text fw={700}>{props.name}</Text>
                <Divider/>
                <Text>{props.desc}</Text>
            </Card>
        </div>
    )
}

export default ProfileCard