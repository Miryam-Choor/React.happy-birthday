import { useI18nContext } from "../hooks/useI18nContext";

const LANGUAGE_OPTIONS = [
  { value: "hebrew", label: "עברית" },
  { value: "english", label: "English" },
  { value: "french", label: "Français" },
];

function ChooseLanguage() {
  const { setLanguage } = useI18nContext();

  const handleChange = (event) => {
    setLanguage(event.target.value);
  };

  return (
    <div>
      <label htmlFor="language-select">בחר שפה:</label>
      <select id="language-select" onChange={handleChange}>
        {LANGUAGE_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ChooseLanguage;