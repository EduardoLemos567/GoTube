import VideoDTO from "../dtos/VideoDTO"
import image from '../assets/react.svg'
import styles from './VideoGrid.module.css'
import { Link } from "react-router-dom"
import { useApiServices } from "../providers/ApiServicesProvider"
import { useEffect, useState } from "react"
import type UserDTO from "../dtos/UserDTO"
import { useLogger } from "../providers/LoggerProvider"

function formatDuration(duration: Date) {
    const hours = duration.getHours();
    const minutes = duration.getMinutes();
    const seconds = duration.getSeconds();
    let total = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    if (hours > 0) { total = `${hours}:` + total }
    return total
}

type Props = {
    videoList: Array<VideoDTO>
}

export default function VideoGrid({ videoList }: Props) {
    const [usersList, setUsersList] = useState<UserDTO[]>();
    const logger = useLogger();
    const api = useApiServices();

    async function acquireUsers() {
        const ids = videoList.map((video) => video.AuthorId);
        const users = await api.users.getUsers(ids);
        return users;
    }

    async function acquireEffect() {
        try {
            const users = await acquireUsers();
            setUsersList(users);
        }
        catch (error) {
            logger.error(`failed to acquire video list error: ${error}`)
        }
    }

    useEffect(() => { acquireEffect(); }, [videoList]);

    return (
        <div id={styles.video_grid}>
            <ul>
                {videoList.length === 0 && "List is Empty"}
                {videoList.map((video, index) => (
                    <li key={video.Id}>
                        <Link to={`/watch/${video.Id}`}>
                            <img src={image} />
                            {formatDuration(video.Duration)}
                            <br />
                            <h3>{video.Title}</h3>
                            {usersList && usersList.length > 0 &&
                                <>
                                    <br />
                                    <h5>by: {usersList[index].Name}</h5>
                                </>
                            }
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}