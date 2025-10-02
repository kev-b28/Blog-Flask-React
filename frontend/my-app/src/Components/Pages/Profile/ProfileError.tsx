function ProfileError(props : {errorStatus : number}) {
    return (
        <h1>{props.errorStatus}</h1>
    )
}

export default ProfileError