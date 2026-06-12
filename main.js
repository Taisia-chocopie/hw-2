var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;

console.log("Температура у Фаренгейтах:", fahrenheit);

var daysInMonth = 30;
var hoursInMonth = daysInMonth * 24;
var minutesInMonth = hoursInMonth * 60;

console.log("Годин у місяці:", hoursInMonth);
console.log("Хвилин у місяці:", minutesInMonth);

var health = 100;
var energy = 80;

health = health - 26;
energy = energy - 17;

console.log("Здоров'я гравця:", health);
console.log("Енергія гравця:", energy);

var totalPrice = 650;
var discount = 0.1;
var discountedPrice = totalPrice * (1 - discount);

console.log("Ціна зі знижкою:", discountedPrice);

const floatNumber = 12.78;
var roundedDown = Math.floor(floatNumber);

console.log("Округлене число:", roundedDown);

const floatString = "45.67";
var parsedFloat = parseFloat(floatString);

console.log("Десяткове число:", parsedFloat);

const intString = "123";
var parsedInt = parseInt(intString);

console.log("Ціле число:", parsedInt);

var number = 64;
var sqrtNumber = Math.sqrt(number);

console.log("Квадратний корінь:", sqrtNumber);

const integer = 42;
const stringNumber = "256";

var convertedInt = parseInt(stringNumber);
console.log("Перетворений рядок у число:", convertedInt);

var convertedString = integer.toString();
console.log("Перетворене число у рядок:", convertedString);