class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log(`Привет, я ${this.name}, мне ${this.age} лет`);
    }
}

const person1 = new Person("Алексей", 25);
const person2 = new Person("Мария", 30);
person1.introduce();
person2.introduce();

class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

const rect = new Rectangle(5, 10);
console.log(`Площадь: ${rect.getArea()}`);
console.log(`Периметр: ${rect.getPerimeter()}`);

class Counter {
    constructor() {
        this.count = 0;
    }

    increment() {
        this.count++;
    }

    decrement() {
        this.count--;
    }

    getValue() {
        return this.count;
    }
}

const counter = new Counter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log(`Значение счётчика: ${counter.getValue()}`);

class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }

    getInfo() {
        return `${this.title} (${this.year}) — ${this.author}`;
    }
}

const book1 = new Book("Война и мир", "Лев Толстой", 1869);
const book2 = new Book("Преступление и наказание", "Фёдор Достоевский", 1866);
const book3 = new Book("Мастер и Маргарита", "Михаил Булгаков", 1967);

console.log(book1.getInfo());
console.log(book2.getInfo());
console.log(book3.getInfo());

class CountdownTimer {
    constructor(seconds) {
        this.seconds = seconds;
        this.intervalId = null;
    }

    start() {
        if (this.intervalId) return;
        
        this.intervalId = setInterval(() => {
            if (this.seconds > 0) {
                this.seconds--;
                console.log(this.seconds);
            }
            
            if (this.seconds === 0) {
                clearInterval(this.intervalId);
                this.intervalId = null;
                console.log("Время вышло!");
            }
        }, 1000);
    }

    reset(newSeconds) {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.seconds = newSeconds;
    }
}

const timer = new CountdownTimer(5);
timer.start();

class ShoppingCart {
    constructor() {
        this.items = [];
    }

    addItem(item) {
        this.items.push(item);
    }

    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }

    getTotalItems() {
        return this.items.length;
    }

    showItems() {
        console.log("Товары в корзине:", this.items.join(", "));
    }
}

const cart = new ShoppingCart();
cart.addItem("Яблоки");
cart.addItem("Хлеб");
cart.addItem("Молоко");
cart.removeItem("Хлеб");
console.log(`Общее количество товаров: ${cart.getTotalItems()}`);
cart.showItems();

class Password {
    constructor(value) {
        this.value = value;
    }

    isValid() {
        return this.value.length >= 8;
    }

    mask() {
        if (this.value.length <= 3) {
            return "*".repeat(this.value.length);
        }
        const visiblePart = this.value.slice(0, 3);
        const maskedPart = "*".repeat(this.value.length - 3);
        return visiblePart + maskedPart;
    }
}

const pass1 = new Password("pass1234");
const pass2 = new Password("abc");
console.log(`Пароль "pass1234" валиден: ${pass1.isValid()}`);
console.log(`Маскированный пароль: ${pass1.mask()}`);
console.log(`Пароль "abc" валиден: ${pass2.isValid()}`);
console.log(`Маскированный пароль: ${pass2.mask()}`);

class SimpleCalendar {
    constructor(day, month, year) {
        this.day = day;
        this.month = month;
        this.year = year;
    }

    getDateTime() {
        const formattedDay = String(this.day).padStart(2, "0");
        const formattedMonth = String(this.month).padStart(2, "0");
        return `${formattedDay}.${formattedMonth}.${this.year}`;
    }
}

const date1 = new SimpleCalendar(5, 12, 2023);
const date2 = new SimpleCalendar(25, 7, 2024);
const date3 = new SimpleCalendar(1, 1, 2025);
console.log(date1.getDateTime());
console.log(date2.getDateTime());
console.log(date3.getDateTime());

class Calculator {
    calculate(a, b, operation) {
        switch (operation) {
            case "+":
                return a + b;
            case "-":
                return a - b;
            case "*":
                return a * b;
            case "/":
                if (b === 0) {
                    console.log("Ошибка: деление на ноль");
                    return null;
                }
                return a / b;
            default:
                console.log(`Операция "${operation}" не поддерживается`);
                return null;
        }
    }
}

const calc = new Calculator();
console.log(`10 + 5 = ${calc.calculate(10, 5, "+")}`);
console.log(`10 - 5 = ${calc.calculate(10, 5, "-")}`);
console.log(`10 * 5 = ${calc.calculate(10, 5, "*")}`);
console.log(`10 / 5 = ${calc.calculate(10, 5, "/")}`);
console.log(`10 / 0 = ${calc.calculate(10, 0, "/")}`);
console.log(`10 ^ 5 = ${calc.calculate(10, 5, "^")}`);

class Player {
    constructor(name, health = 100, level = 1) {
        this.name = name;
        this.health = health;
        this.level = level;
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health < 0) {
            this.health = 0;
        }
        console.log(`${this.name} получил ${amount} урона. Здоровье: ${this.health}`);
    }

    heal(amount) {
        this.health += amount;
        if (this.health > 100) {
            this.health = 100;
        }
        console.log(`${this.name} восстановил ${amount} здоровья. Здоровье: ${this.health}`);
    }

    levelUp() {
        this.level++;
        console.log(`${this.name} повысил уровень до ${this.level}`);
    }

    getStatus() {
        console.log(`Игрок: ${this.name}, Здоровье: ${this.health}, Уровень: ${this.level}`);
    }
}

const player = new Player("Артур");
player.getStatus();
player.takeDamage(30);
player.heal(15);
player.levelUp();
player.getStatus();