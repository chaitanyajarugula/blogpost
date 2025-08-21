import { initDatabase } from "./db/init.js";
import { Post } from "./db/model.js";
await initDatabase();
await Post.deleteMany({title:"new book"});
const post = new Post({
    title:"new book",
    author:"new author",
    contents:"new contents",
    tags:["new","book"]
})
const created_post = await post.save();
await Post.findByIdAndUpdate(created_post._id,{title:"updated book"});
const posts = await Post.find();
console.log(posts);