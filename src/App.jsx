import { useState } from "react";
import { movies } from "./constants/movies";
import { validateSurvey } from "./utils/validation";
import SurveyCard from "./components/SurveyCard";
import SurveyForm from "./components/SurveyForm";
import SurveySummary from "./components/SurveySummary";

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  movie: "",
  comment: "",
};

export default function App() {
  // data: สิ่งที่ผู้ใช้กรอก
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  // UI state: ผลการตรวจ และหน้าที่กำลังแสดง
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateSurvey(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitted(true);
    }
  }

  function handleReset() {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
  }

  function handleRestart() {
    handleReset();
    setIsSubmitted(false);
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6">
      <SurveyCard title="Movie Survey">
        {isSubmitted ? (
          <SurveySummary data={formData} onRestart={handleRestart} />
        ) : (
          <SurveyForm
            formData={formData}
            errors={errors}
            movies={movies}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        )}
      </SurveyCard>
    </main>
  );
}
