import { useEffect, useState } from 'react';
import VideoGrid from '../components/VideoGrid'
import VideoDTO from '../dtos/VideoDTO';
import MockUtils from '../services/MockUtils'
import styles from './Home.module.css'

export default function Home() {
    const [list, setList] = useState<Array<VideoDTO>>([])

    async function acquireVideoList(): Promise<VideoDTO[]> {
        const videos = []
        for (let index = 0; index < 20; index++) {
            const id = MockUtils.genId();
            const video = new VideoDTO(
                id,
                MockUtils.genVideoTitle(id),
                MockUtils.genVideoDuration(id),
                MockUtils.genId()
            );
            videos.push(video);
        }
        await MockUtils.delay(2000);
        return videos;
    }

    async function acquireEffect() {
        const videos = await acquireVideoList();
        setList(videos);
    }

    useEffect(acquireEffect);

    return (
        <>
            <div id={styles.home}>Home</div>
            <VideoGrid list={list} />
        </>
    )
}