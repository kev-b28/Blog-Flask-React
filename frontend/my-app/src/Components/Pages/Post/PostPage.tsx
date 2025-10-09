import { Divider, Skeleton, Text, Breadcrumbs } from "@mantine/core"
import { useMantineTheme } from "@mantine/core"

// TODO: Make author text link to profile

function PostPage() {
    const theme = useMantineTheme()

    const authorAndPfp = <div style={{display:"flex", alignItems:"center"}}>
        <Skeleton height={30} circle/>
        <Text ml="10px">Author</Text>
    </div>

    const publishAndEditStr = <>October 5th 2025 (Edited October 9th 2025)</>

    return (
        <div className="PostPageDiv">
            <div className="PostPageHeaderDiv">
                <Text fw={700} fz={"h1"}>Title</Text>
                <Text fz={"h2"} c={theme.colors.gray[6]}>Subtitle</Text>
                <Breadcrumbs separator="•">
                    <div>
                        {authorAndPfp}
                    </div>
                    {publishAndEditStr}
                </Breadcrumbs>
            </div>
            <Divider my="lg"/>
            <div className="PostPageContentDiv">
                hello this is a test blah blah
            </div>
        </div>
    )
}

export default PostPage