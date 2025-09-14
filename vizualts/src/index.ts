// 1. Обобщенный класс Stack<T>
class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }

    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }
}

// 2
interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}

type UserKeys = keyof User;

function getUserProperty(user: User, key: UserKeys) {
    return user[key];
}

// 3.
const car = {
    brand: "Toyota",
    year: 2020
};

type CarType = typeof car;

// 4.
type IsArrayType<T> = T extends any[] ? true : false;

// 5.
type ExtractNumber<T> = T extends number[] ? T[number] : never;

type ReadonlyOptional<T> = {
    readonly [K in keyof T]?: T[K];
}

interface UserOnly{
    id: number,
    name: string
}

type ReadonlyOptionalUser = ReadonlyOptional<UserOnly>;

const user1: ReadonlyOptionalUser = {};
const user2: ReadonlyOptionalUser = { id: 1 };
const user3: ReadonlyOptionalUser = { id: 1, name: "Alex" };

console.log(user3)

// 7. Тип Getters
type Getters<T> = {
    [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type User2 = {
    name: string;
    age: number;
};

type UserGetters = Getters<User>;

const userGetters2: { getName: () => string; getAge: () => number } = {
    getName: () => "Alice",
    getAge: () => 30,
};

console.log(userGetters2.getAge())

// 8. EventHandler
type EventHandler<Events extends string> = {
    [E in Events as `on${Capitalize<E>}`]: () => void;
};

type Handlers = EventHandler<'click' | 'hover' | 'submit'>;

const setEvent: Handlers = {
    onClick: () => {},
    onHover: () => {},
    onSubmit: () => {}
};

// 9. CSSUnits и CSSValue
type CSSUnits = 'px' | 'em' | 'rem' | '%'

type CSSValue = `${number}${CSSUnits}`;

function setStyle(value: CSSValue) {
    console.log(`Установлен стиль со значением: ${value}`);
}

setStyle("100px");
setStyle("2.5em");
setStyle("50%");
setStyle("1rem");
// 10. Обобщенный класс Pair
class Pair<T, U> {
    constructor(private first: T, private second: U) {}

    getFirst(): T {
        return this.first;
    }

    getSecond(): U {
        return this.second;
    }
}

// 11. Класс-синглтон AppConfig
class AppConfig {
    private static instance: AppConfig;
    private config: any;

    private constructor() {
        this.config = { appName: "MyApp", version: "1.0.0" };
    }

    static getInstance(): AppConfig {
        if (!AppConfig.instance) {
            AppConfig.instance = new AppConfig();
        }
        return AppConfig.instance;
    }

    getConfig(): any {
        return this.config;
    }
}

// 12. Функция withLogging
function withLogging<T extends object>(obj: T): T {
    return new Proxy(obj, {
        get(target: T, prop: string | symbol) {
            const value = (target as any)[prop];
            if (typeof value === 'function') {
                return function (...args: any[]) {
                    console.log(`Вызов ${String(prop)} с аргументами:`, args);
                    const result = value.apply(target, args);
                    console.log(`Результат ${String(prop)}:`, result);
                    return result;
                };
            }
            return value;
        }
    });
}

// 13. Тип ApiRoutes
type ApiRoutes<Paths extends string> = {
    [K in Paths as `get${Capitalize<K extends `/${infer R}` ? R : K>}`]: () => void;
};

// Тестирование
console.log("1. Stack:");
const stack = new Stack<number>();
stack.push(1);
stack.push(2);
console.log("Верхний элемент:", stack.peek());
console.log("Удален:", stack.pop());

console.log("\n2. User keys:");
const user: User = { id: 1, name: "John", email: "john@test.com", age: 25 };
console.log("Имя пользователя:", getUserProperty(user, 'name'));

console.log("\n3. Car type:");
console.log("Марка:", car.brand, "Год:", car.year);

console.log("\n4. Проверка массива:");
console.log("number[] - массив?", true);
console.log("string - массив?", false);

console.log("\n5. Извлечение из массива:");
console.log("Из number[] извлекается: number");
console.log("Из string[] извлекается: never");

console.log("\n6. ReadonlyOptional:");
const testUser: ReadonlyOptional<User> = { id: 1, name: "Test" };
console.log("Объект создан:", testUser);

console.log("\n7. Геттеры:");
console.log("Для User создаются: getId, getName, getEmail, getAge");

console.log("\n8. Обработчики событий:");
console.log("Созданы: onClick, onHover, onSubmit");

console.log("\n9. CSS значения:");
console.log("Примеры: 100px, 2.5em, 1rem, 50%");

console.log("\n10. Пара значений:");
const pair = new Pair("текст", 123);
console.log("Первое:", pair.getFirst());
console.log("Второе:", pair.getSecond());

console.log("\n11. Синглтон:");
const config1 = AppConfig.getInstance();
const config2 = AppConfig.getInstance();
console.log("Один и тот же экземпляр?", config1 === config2);
console.log("Конфиг:", config1.getConfig());

console.log("\n12. Логирование методов:");
const obj = withLogging({
    sum: (a: number, b: number) => a + b,
    sayHello: (name: string) => `Привет, ${name}!`
});
obj.sum(2, 3);
obj.sayHello("Мир");

console.log("\n13. API routes:");
type Routes = '/user' | '/post';
type Api = ApiRoutes<Routes>;
const api: Api = {
    getUser: () => console.log("Получение пользователя"),
    getPost: () => console.log("Получение поста")
};
api.getUser();
api.getPost();