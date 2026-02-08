import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from '@/lib/events'

const Page = () => {


  return (
    <section className="scroll-smooth">
      <h1 className="text-center">Dipum Poudel<br />Whoa</h1>
      <p className="text-center mt-5">Developer and developer</p>

      <ExploreBtn name="Explore Events" />


      <div className="mt-20 space-y-7" >

        <h3 id="events">Events</h3>
        <ul className="events">
          {events.map((event) => (
            <li className="list-none" key={event.title}>
              <EventCard title={event.title} image={event.image} location={event.location} date={event.date} time={event.time} />
              <EventCard title={event.title} image={event.image} location={event.location} date={event.date} time={event.time} />
              <EventCard title={event.title} image={event.image} location={event.location} date={event.date} time={event.time} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Page;