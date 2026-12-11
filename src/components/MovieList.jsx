export default function MovieList({ movies, selectedMovie, onChange, error }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium text-gray-700">
        เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
      </legend>

      {movies.map((movie) => (
        <label
          key={movie.title}
          className="flex cursor-pointer items-start gap-3 rounded-md p-2 hover:bg-gray-50"
        >
          <input
            type="radio"
            name="movie"
            value={movie.title}
            checked={selectedMovie === movie.title}
            onChange={onChange}
            className="mt-1 accent-purple-600"
          />
          <span>
            <span className="block text-sm text-gray-900">
              {movie.title} ({movie.year})
            </span>
            <span className="block text-sm text-gray-500">
              Director: {movie.director}
            </span>
          </span>
        </label>
      ))}

      {error && <p className="text-sm text-red-500">{error}</p>}
    </fieldset>
  );
}
