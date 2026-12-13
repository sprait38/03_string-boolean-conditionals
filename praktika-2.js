const name = 'Александр';
const surname = 'Ярков';

function normalize(value) {
  return value.slice(0, 1).toUpperCase() + value.slice(1).toLowerCase();
}

const formattedName = normalize(name);
const formattedSurname = normalize(surname);
const message = formattedName !== name || formattedSurname !== surname
  ? 'Имя было преобразовано'
  : 'Имя осталось без изменений';

console.log(formattedName, formattedSurname, message);
