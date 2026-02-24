import UserDTO from "../dtos/userDTO";
import MockUtils from "./MockUtils";

export default class UserService {
    async getUser(id: string): Promise<UserDTO> {
        const user: UserDTO = new UserDTO(id, MockUtils.genUserName(id));
        return Promise.resolve(user);
    }
    async getUsers(): Promise<UserDTO[]> {
        const users: UserDTO[] = [];
        return Promise.resolve(users);
    }
}