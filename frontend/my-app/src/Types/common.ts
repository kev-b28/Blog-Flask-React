export type Post = {_id : { $oid : string }, title : string, content : string}
export type Posts = Post[]
export type MaybePosts = Posts | undefined
export type MaybeString = string | undefined
export type Profile = {posts : Posts, name : MaybeString, username : string, desc : MaybeString}
export type MaybeProfile = Profile | undefined
//username : string, 