import VideoDTO from "../dtos/videoDTO";
import MockUtils from "./MockUtils";

export default class VideoService {
    async getVideo(id: string): Promise<VideoDTO> {
        const video: VideoDTO = new VideoDTO(
            id,
            MockUtils.genVideoTitle(id),
            MockUtils.genVideoDuration(id));
        return Promise.resolve(video);
    }
    async getVideos(): Promise<VideoDTO[]> {
        const videos: VideoDTO[] = [];
        return Promise.resolve(videos);
    }
}