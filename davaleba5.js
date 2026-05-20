// 1
function countdown(sec) {
  const interval = setInterval(() => {
    console.log(sec);
    if (sec === 0) {
      clearInterval(interval);
    }
    sec--;
  }, 1000);
}
countdown(5);

// 2
function matchRandom(num) {
  let random;
  do {
    random = Math.floor(Math.random() * 10) + 1;
    console.log("Random:", random);
  } while (random !== num);
  console.log("daemtxva:", random);
}
matchRandom(9);


// 3
function checkNumber(n, callback) {
  if (n > 27) {
    callback();
  } else {
    console.log("n naklebia");
  }
}
checkNumber(30, () => {
  console.log("metia 27-ze");
});


//4
// ---------than/catch-----
function getUsers(api) {
  fetch(api)
    .then(res => res.json())
    .then(data => {
      console.log(data.slice(0, 4));
    })
    .catch(err => {
      console.log(err);
    });
}
getUsers("https://jsonplaceholder.typicode.com/users");

// ---------async/await-------
async function getUsersAsync(api) {
  try {
    const res = await fetch(api);
    const data = await res.json();

    console.log(data.slice(0, 4));
  } catch (err) {
    console.log(err);
  }
}
getUsersAsync("https://jsonplaceholder.typicode.com/users");


// 5

let people = [
  { name: "Giorgi", age: 25 },
  { name: "Nika", age: 15 },
  { name: "Mariam", age: 30 },
  { name: "Luka", age: 18 }
];

const groupedPeople = people.reduce((acc, person) => {
  if (person.age > 10 && person.age < 20) {
    acc.between10And20.push(person);
  } else {
    acc.other.push(person);
  }

  return acc;
}, {
  between10And20: [],
  other: []
});
console.log(groupedPeople);


// 6
function compareNumbers(a, b, callback) {
  if (a > b) {
    callback("metia");
  } else {
    callback("naklebia an tolia");
  }
}
compareNumbers(10, 5, (msg) => {
  console.log(msg);
});


// 7
let products = [
  { name: "Mouse", price: 15 },
  { name: "Keyboard", price: 45 },
  { name: "USB Cable", price: 7 },
  { name: "Headphones", price: 29.9 },
  { name: "Webcam", price: 52 }
];

const groupedProducts = products.reduce((acc, product) => {
  if (product.price > 20) {
    acc.moreThan20.push(product);
  } else {
    acc.lessOrEqual20.push(product);
  }

  return acc;
}, {
  moreThan20: [],
  lessOrEqual20: []
});
console.log(groupedProducts);