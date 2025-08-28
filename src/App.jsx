import { useState } from "react";
import Card from "./components/Card";
import { getRandomItem } from "./lib/utils";
import phrases from './data/phrases.json';
import { aristoteles, bacon, descartes, gandhi, mandela, nietzsche, protagoras, rousseau, sartre, socrates } from './assets';

const images = { aristoteles, bacon, descartes, gandhi, mandela, nietzsche, protagoras, rousseau, sartre, socrates };

function App() {
  const [item, setItem] = useState(getRandomItem(phrases));

  const styles = {
    backgroundImage: `url(${images[item.img]})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transition: 'background-image 0.5s ease-in-out'
  };

  return (
    <div
      className="min-h-screen grid place-content-center px-4"
      style={styles}
    >
      <Card
        item={item}
        setItem={setItem}
        phrases={phrases}
        images={images}
      />
    </div>
  );
}

export default App;