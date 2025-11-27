const persons = [
    {
        id: 1,
        firstname: "Dan",
        lastname: "Tiger",
        image: "url",
        birthday: "03.18.1990",
        gender: "male",
        hobbie: ["Football", "Reading"],
        nationality: "switzerland",
        friends: [325330, 325334],
        residence: 10041
    },
    {
        id: 2,
        firstname: "Fan",
        lastname: "Tiger",
        image: "url",
        birthday: "03.18.2005",
        gender: "male",
        hobbie: ["Football", "Reading"],
        nationality: "switzerland",
        friends: [325330, 325334],
        residence: 10041
    },
    {
        id: 3,
        firstname: "Frank",
        lastname: "Lion",
        image: "url",
        birthday: "10.05.1991",
        gender: "male",
        hobbie: ["walking", "basketball"],
        nationality: "syria",
        friends: ["", "", ""],
        residence: 10041
    },
    {
        id: 4,
        firstname: "Bilal",
        lastname: "Zakki",
        image: "url",
        birthday: "08.19.1999",
        gender: "female",
        hobbie: ["swimming", "walking"],
        nationality: "canda",
        friends: [325330, 325326],
        residence: 10012
    },
    {
        id: 10,
        firstname: "Omar",
        lastname: "Khaled",
        image: "url",
        birthday: "01.11.2001",
        gender: "male",
        hobbie: ["basketball", "swimming"],
        nationality: "jordan",
        friends: [],
        residence: 10041
    },
    {
        id: 11,
        firstname: "Maria",
        lastname: "Costa",
        image: "url",
        birthday: "02.24.1992",
        gender: "female",
        hobbie: ["traveling", "reading"],
        nationality: "portugal",
        friends: [325333],
        residence: 10025
    },
    {
        id: 12,
        firstname: "Eren",
        lastname: "Demir",
        image: "url",
        birthday: "05.10.1997",
        gender: "male",
        hobbie: ["gym", "movies"],
        nationality: "turkey",
        friends: [],
        residence: 10041
    },
    {
        id: 13,
        firstname: "Nora",
        lastname: "Schmidt",
        image: "url",
        birthday: "11.03.1989",
        gender: "female",
        hobbie: ["painting", "hiking"],
        nationality: "austria",
        friends: [325326, 325334],
        residence: 10010
    },
    {
        id: 14,
        firstname: "Hakim",
        lastname: "Rahman",
        image: "url",
        birthday: "03.03.1994",
        gender: "male",
        hobbie: ["football", "programming"],
        nationality: "morocco",
        friends: [],
        residence: 10014
    }
]

//TASK1:

//id e gore tapan function
function findById(id) {
    return persons.find(person => person.id === id);
}

console.log(findById(2));

//gendere gore tapan function
function findbyGender(gender) {
    return persons.filter(person => person.gender === gender);
}

console.log(findbyGender("female"));

//yeni object elave edilmesi
Person1 = {
    id: 15,
    firstname: "Mehemmed",
    lastname: "Memmedov",
    image: "url",
    birthday: "23.10.2006",
    gender: "male",
    nationality: "Azeri",
}
function addPerson(newPerson) {
    persons.push(newPerson);
    persons.unshift(newPerson);
}
addPerson(Person1);
console.log(persons);

//5ci indeks taski
splicedPersons = persons.splice(5, 3, Person1, Person1, Person1);
console.log(persons);

//TASK2:
//en boyuk  elementi tapan function
numbers = [12, 45, 3, 7, 22, 89, 5];
function BiggestNumber(array) {
    for (let i = 0; i < array.length; i++) {
        for (let j = i + 1; j < array.length; j++) {
            if (array[i] < array[j]) {
                let temp = array[i];
                array[i] = array[j];
                array[j] = temp;
            }
        }
        console.log(array[i]);
        break;
    }
}
BiggestNumber(numbers);
//edede gore indeksi tapan function
function findIndexOfNumber(array, number) {
    return array.indexOf(number);
}
console.log(findIndexOfNumber(numbers, 22));

//minimum elementi tapan function
function smallestNumber(array) {
    for (let i = 0; i < array.length; i++) {
        for (let j = i + 1; j < array.length; j++) {
            if (array[i] > array[j]) {
                let temp = array[i];
                array[i] = array[j];
                array[j] = temp;
            }
        }
        console.log(array[i]);
        break
    }

}
smallestNumber(numbers);

//cemini tapan function
function sumOfNumbers(array) {
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    console.log(sum);
}
sumOfNumbers(numbers);

//fibonacchi tapan function
startArray = [0, 1];
function fibonacci(n) {
    for (let i = 2; i < n; i++) {
        startArray[i] = startArray[i - 1] + startArray[i - 2];
        startArray.push(startArray[i]);
    }
    console.log(startArray.splice(0, n));
}
fibonacci(10);

//polindrom yoxluyan function
function isPalindrome(str) {
    const reversedStr = str.split('').reverse().join('');
    return str === reversedStr;
}
console.log(isPalindrome("madam"));
console.log(isPalindrome("salam"));