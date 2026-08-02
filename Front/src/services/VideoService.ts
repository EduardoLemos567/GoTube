import VideoDTO from "../dtos/VideoDTO";
import MockUtils from "./MockUtils";

export default class VideoService {
    public async getVideo(id: string): Promise<VideoDTO> {
        const video: VideoDTO = new VideoDTO(
            id,
            MockUtils.genVideoTitle(id),
            MockUtils.genVideoDuration(id),
            MockUtils.genId());
        await MockUtils.delay(2000);
        return Promise.resolve(video);
    }
    public async getVideos(): Promise<VideoDTO[]> {
        const videos: VideoDTO[] = [];
        await MockUtils.delay(2000);
        return Promise.resolve(videos);
    }
}