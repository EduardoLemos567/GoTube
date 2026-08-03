import UserDTO from "../dtos/UserDTO";
import MockUtils from "./MockUtils";

export default class UserService {
    private users: Map<string, UserDTO>;

    public get Users(): UserDTO[] { return [...this.users.values()]; }

    constructor() {
        this.users = new Map();
        for (let index = 0; index < 30; index++) {
            const id: string = MockUtils.genId();
            const user: UserDTO = new UserDTO(id, MockUtils.genUserName(id));
            this.users.set(id, user);
        }
    }

    public async getUser(id: string): Promise<UserDTO | undefined> {
        const user = this.users.get(id)
        await MockUtils.randDelay();
        return Promise.resolve(user);
    }

    public async getUsers(ids: string[]): Promise<UserDTO[]> {
        const users = ids.map((id) => this.users.get(id)).filter((user) => user !== undefined);
        await MockUtils.randDelay();
        return Promise.resolve(users);
    }

    public async getAllUsers(): Promise<UserDTO[]> {
        await MockUtils.randDelay();
        return Promise.resolve(this.Users);
    }

    public async login(): Promise<UserDTO> {
        await MockUtils.randDelay();
        return Promise.resolve(this.Users[0]);
    }
}