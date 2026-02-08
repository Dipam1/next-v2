import Image from "next/image"
import Link from "next/link"

interface Prop {
    title: string,
    image: string,
    location: string,
    date: string,
    time: string,
}

const EventCard = ({ title, image }: Prop) => {
    return (
        <Link href={`/events`} id="event-card">
            <Image alt="event-image" src={image} width={500} height={300} />
            <p className="text-center">{title}</p>
        </Link>
    )
}

export default EventCard