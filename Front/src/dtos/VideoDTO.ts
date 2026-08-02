export default class VideoDTO {
    private _id: string;
    private _title: string;
    private _duration: Date;
    private _author_id: string;
    constructor(id: string, title: string, duration: Date, author_id: string) {
        this._id = id;
        this._title = title;
        this._duration = duration;
        this._author_id = author_id;
    }
    get Id(): string { return this._id; }
    get Title(): string { return this._title; }
    get Duration(): Date { return this._duration; }
    get AuthorId(): string { return this._author_id; }
}