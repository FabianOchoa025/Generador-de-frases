function Phrase({ phrase }) {
  return (
    <div className="mb-6 text-center">
      <h2 className="
        relative md:text-xl mb-2 text-black font-semibold 
        before:content-['“'] before:text-2xl md:before:text-3xl before:text-gray-700 before:mr-2
        after:content-['”'] after:text-2xl md:after:text-3xl after:text-gray-700 after:ml-2"
      >
        {phrase.phrase}
      </h2>
      <p className="md:text-lg font-medium text-gray-600 italic">
        - {phrase.author}
      </p>
    </div>
  );
}

export default Phrase;