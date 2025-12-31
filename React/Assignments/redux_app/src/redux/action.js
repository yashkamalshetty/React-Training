// Part 2
export const FETCH_POSTS_REQUEST = 'FETCH_POSTS_REQUEST';
export const FETCH_POSTS_SUCCESS = 'FETCH_POSTS_SUCCESS';
export const FETCH_POSTS_FAILURE = 'FETCH_POSTS_FAILURE';

export const fetchPosts = () => {
    return async (dispatch) => {
        dispatch({type: FETCH_POSTS_REQUEST});
        try{
            const res = await fetch("https://jsonplaceholder.typicode.com/posts");
            if (!res.ok) {
                throw new Error(`HTTP error! Status: ${res.status}`);
            }
            const data = await res.json();
            dispatch({type: FETCH_POSTS_SUCCESS, payload: data});
        }
        catch(error){
            dispatch({type: FETCH_POSTS_FAILURE, payload: error.message});
        }
    }
}