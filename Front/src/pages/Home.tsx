import { useEffect, useState } from 'react';
import VideoGrid from '../components/VideoGrid'
import VideoDTO from '../dtos/VideoDTO';
import styles from './Home.module.css'
import { useLogger } from '../providers/LoggerProvider';
import { useApiServices } from '../providers/ApiServicesProvider';

export default function Home() {
    const [videoList, setVideoList] = useState<Array<VideoDTO>>([])
    const logger = useLogger();
    const api = useApiServices();

    async function acquireVideoList(): Promise<Array<VideoDTO>> {
        const videos = await api.videos.getAllVideos();
        return videos;
    }

    async function acquireEffect() {
        try {
            const videos = await acquireVideoList();
            setVideoList(videos);
        }
        catch (error) {
            logger.error(`failed to acquire video list error: ${error}`)
        }
    }

    useEffect(() => { acquireEffect(); }, []);

    return (
        <>
            <div id={styles.home}>
                <VideoGrid videoList={videoList} />
            </div>
        </>
    )
}