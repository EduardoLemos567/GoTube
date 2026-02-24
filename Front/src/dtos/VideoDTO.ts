export default class VideoDTO {
    private _id: string;
    private _title: string;
    private _duration: Date
    constructor(id: string, title: string, duration: Date) {
        this._id = id;
        this._title = title;
        this._duration = duration;
    }
    get Id(): string { return this._id; }
    get Title(): string { return this._title; }
    get Duration(): Date { return this._duration; }
}