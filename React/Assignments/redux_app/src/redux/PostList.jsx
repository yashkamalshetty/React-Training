// Part 4
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from './action';

function PostList() {

    const {posts, loading, error} = useSelector(state => state);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch])

    if(loading){
        return <p style={{ color: "blue", fontWeight: "bold", textAlign: "center" }}>Loading Posts...</p>
    }
    if(error){
        return <p style={{ color: "red", fontWeight: "bold", textAlign: "center"}}>Error : {error}</p>
    }

    return(
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <h2 style={{ color: "#211e1eff", borderBottom: "2px solid #ccc", paddingBottom: "10px", textAlign: "center" }}>
                Posts Fetched From API :
            </h2>
            <ul style={{ listStyle: "none", padding: "5px" }}>
                {posts.map(post => (
                    <li 
                        key={post.id}
                        style={{
                            border: "5px solid #cbbcbcff",
                            borderRadius: "5px",
                            padding: "10px",
                            marginBottom: "10px",
                            backgroundColor: "#ebe6e6ff"
                        }}
                    >
                        <h3 style={{ margin: "0 0 5px 0", color: "#514a4aff" }}>Post {post.id}</h3>
                        <strong>{post.title}</strong> - {post.body}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default PostList;
