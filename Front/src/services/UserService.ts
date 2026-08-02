import UserDTO from "../dtos/UserDTO";
import MockUtils from "./MockUtils";

export default class UserService {
    public async getUser(id: string): Promise<UserDTO> {
        const user: UserDTO = new UserDTO(id, MockUtils.genUserName(id));
        await MockUtils.delay(2000);
        return Promise.resolve(user);
    }
    public async getUsers(): Promise<UserDTO[]> {
        const users: UserDTO[] = [];
        await MockUtils.delay(2000);
        return Promise.resolve(users);
    }
}