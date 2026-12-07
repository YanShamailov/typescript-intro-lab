const title: string = "Гарри Поттер";
const author: string = "Джоан Роулинг";
const isAvailable: boolean = true;

function getBookInfo(title: string, author: string): string {
    return title + " — " + author;
}

const getAvailabilityMessage = (isAvailable: boolean): string =>
    isAvailable ? "Книга доступна" : "Книга выдана";

console.log(getBookInfo(title, author));
console.log(getAvailabilityMessage(true));
console.log(getAvailabilityMessage(false));