import Phrase from './Phrase'
import { getRandomItem } from '../lib/utils'

function Card({ item, setItem, phrases }) {
  return (
    <div className='max-w-lg bg-white/60 backdrop-blur-md rounded-lg shadow-md p-5 text-center'>
      <Phrase phrase={item} />
      <button
        type='button'
        className='mx-auto mt-4 block bg-white border shadow rounded py-2 px-4 hover:bg-gray-100 transition-colors duration-300 ease-in-out cursor-pointer'
        onClick={() => setItem(getRandomItem(phrases))}
      >
        Next Phrase
      </button>
    </div>
  );
}

export default Card;
