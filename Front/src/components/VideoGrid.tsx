import type VideoDTO from "../dtos/VideoDTO"

type Props = {
    list: Array<VideoDTO>
}

export default function VideoGrid({ list }: Props) {
    return (
        <>
            <ul>
                {list.map((item) => (
                    <li key={item.Id}>
                        {item.Title}
                    </li>
                ))}
            </ul>
        </>
    )
}