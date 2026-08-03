import VideoDTO from "../dtos/VideoDTO";
import MockUtils from "./MockUtils";
import UserService from "./UserService";

export default class VideoService {
    private videos: Map<string, VideoDTO>;

    public get Videos(): VideoDTO[] { return [...this.videos.values()]; }

    constructor(userService: UserService) {
        this.videos = new Map();
        const users = userService.Users;

        for (let index = 0; index < 30; index++) {
            const id: string = MockUtils.genId();
            const video: VideoDTO = new VideoDTO(
                id,
                MockUtils.genVideoTitle(id),
                MockUtils.genVideoDuration(id),
                users[MockUtils.randInt(Math.random(), 0, users.length - 1)].Id
            );
            this.videos.set(id, video);
        }
    }

    public async getVideo(id: string): Promise<VideoDTO | undefined> {
        const video = this.videos.get(id)
        await MockUtils.randDelay();
        return Promise.resolve(video);
    }

    public async getVideos(ids: string[]): Promise<VideoDTO[]> {
        const videos = ids.map((id) => this.videos.get(id)).filter((video) => video !== undefined);
        await MockUtils.randDelay();
        return Promise.resolve(videos);
    }

    public async getAllVideos(): Promise<VideoDTO[]> {
        await MockUtils.randDelay();
        return Promise.resolve(this.Videos);
    }
}