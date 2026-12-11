import { RefreshCw, Send } from "lucide-react";
import TextField from "./TextField";
import MovieList from "./MovieList";
import Button from "./Button";

export default function SurveyForm({
  formData,
  errors,
  movies,
  onChange,
  onSubmit,
  onReset,
}) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="flex flex-col gap-6 p-6">
        <TextField
          label="ชื่อ"
          name="name"
          value={formData.name}
          onChange={onChange}
          placeholder="กรุณากรอกชื่อของคุณ"
          error={errors.name}
          required
        />

        <TextField
          label="อีเมล"
          name="email"
          type="email"
          value={formData.email}
          onChange={onChange}
          placeholder="example@email.com"
          error={errors.email}
          required
        />

        <MovieList
          movies={movies}
          selectedMovie={formData.movie}
          onChange={onChange}
          error={errors.movie}
        />

        <TextField
          label="ความคิดเห็นเกี่ยวกับหนัง"
          name="comment"
          value={formData.comment}
          onChange={onChange}
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          multiline
        />
      </div>

      <div className="flex justify-between border-t border-gray-200 px-6 py-4">
        <Button variant="secondary" icon={RefreshCw} onClick={onReset}>
          รีเซ็ต
        </Button>
        <Button type="submit" icon={Send}>
          ส่งแบบสำรวจ
        </Button>
      </div>
    </form>
  );
}
