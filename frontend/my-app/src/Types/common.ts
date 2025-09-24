export type Post = {title : string, content : string}
export type Posts = Post[]
export type MaybePosts = Posts | undefined
export type Profile = {posts : Posts}
export type MaybeProfile = Profile | undefined
//username : string, 