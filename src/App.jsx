import { I18nProvider } from "./context/I18nContext";
import  ChooseLanguage  from "./components/ChooseLanguage";
import { BirthDate } from "./components/BirthDate";
import  GreetingsList  from "./components/GreetingsList";
import './App.css'

const sampleBirthDate = new Date(2015, 10, 20);

const sampleGreetings = [
  "מזל טוב!",
  "יום הולדת שמח!",
  "עד 120 שנה"
];

function App() {

return (
    <I18nProvider>
      <main>
        <ChooseLanguage />
        <BirthDate birthDate={sampleBirthDate} />
        <GreetingsList greetings={sampleGreetings} />
      </main>
    </I18nProvider>
  );
}

export default App
