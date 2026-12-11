export default function MovieList({ movies, selectedMovie, onChange, error }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm text-gray-800">
        เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
      </legend>

      {movies.map((movie) => (
        <label
          key={movie.title}
          className="flex cursor-pointer items-start gap-3 rounded-md px-2 py-2.5 transition hover:bg-gray-50 has-checked:bg-purple-50"
        >
          <input
            type="radio"
            name="movie"
            value={movie.title}
            checked={selectedMovie === movie.title}
            onChange={onChange}
            className="mt-1 h-4 w-4 cursor-pointer accent-purple-600"
          />
          <span className="flex flex-col gap-0.5">
            <span className="text-sm text-gray-900">
              {movie.title} ({movie.year})
            </span>
            <span className="text-sm text-gray-500">
              Director: {movie.director}
            </span>
          </span>
        </label>
      ))}

      {error && <p className="text-sm text-red-500">{error}</p>}
    </fieldset>
  );
}
