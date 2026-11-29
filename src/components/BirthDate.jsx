function BirthDate({ birthDate }) {
  const currentYear = new Date().getFullYear();
  const birthYear = birthDate.getFullYear();
  const age = currentYear - birthYear;
  const formattedDate = birthDate.toLocaleDateString("he-IL");

  return (
    <p>
      מזל טוב! אתה בן {age}. תאריך הלידה שלך הוא: {formattedDate}
    </p>
  );
}

export default BirthDate;