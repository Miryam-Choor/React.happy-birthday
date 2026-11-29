import { GreetingCard } from "./GreetingCard";

function GreetingsList({ greetings }) {
  return (
    <div>
      {greetings.map((greeting, index) => (
        <GreetingCard key={index} greeting={greeting} />
      ))}
    </div>
  );
}

export default GreetingsList;