import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers } from './userAction';

function Fetch() {

    const {users, loading, errors} = useSelector(state => state);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch])

    if(loading){
        return <p>Loading User Details...</p>
    }
    if(errors){
        return <p>Error : {errors}</p>
    }

    return(
        <div>
            <h2>Users From API :</h2>
            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        <strong>{user.name}</strong> - {user.email}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Fetch;