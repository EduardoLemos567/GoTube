export default class UserDTO {
    private _id: string;
    private _name: string;
    constructor(id: string, name: string) {
        this._id = id;
        this._name = name;
    }
    get Id(): string { return this._id; }
    get Name(): string { return this._name; }
}