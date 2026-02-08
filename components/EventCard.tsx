import Image from "next/image"
import Link from "next/link"

interface Prop {
    title: string;
    image: string;
    location?: string;
    date?: string;
    time?: string;
}

const EventCard = ({ title, image }: Prop) => {
    return (
        <Link href={`/events`} id="event-card" className="group block max-w-sm">
            <div className="overflow-hidden rounded-xl bg-transparent transition-shadow duration-300 ease-out group-hover:shadow-lg">
                <Image
                    alt={title}
                    src={image}
                    width={600}
                    height={360}
                    className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-105 rounded-xl"
                />
            </div>

            <p className="text-center mt-3 font-semibold text-lg transition-colors duration-200 group-hover:text-primary">
                {title}
            </p>
        </Link>
    );
};

export default EventCard