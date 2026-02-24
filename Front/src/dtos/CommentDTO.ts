export default class CommentDTO {
    private _id: string;
    private _video_id: string;
    private _author_id: string;
    private _text: string;
    private _date: Date
    constructor(id: string, video_id: string, author_id: string, text: string, date: Date) {
        this._id = id;
        this._video_id = video_id;
        this._author_id = author_id;
        this._text = text;
        this._date = date;
    }
    get Id(): string { return this._id; }
    get VideoId(): string { return this._video_id; }
    get AuthorId(): string { return this._author_id; }
    get Text(): string { return this._text; }
    get Date(): Date { return this._date; }
}