// 호이스팅(Hoisting)
// var: 호이스팅 undefined
console.log(a);
var a = "전역변수";

// 2. let / const : 호이스팅되고 초기화 안됨
let bb = 20;
console.log(bb); // ReferenceError

// 3. function : 함수 전체가 호이스팅 된다. 정상 실행
getData();
function getData() { console.log("Data..."); }

// 함수 Function

/** 
  function 함수명 (파라메터명, ...) 
  {

     return 반환값;
  }
*/
function getWeatherData() {
    const b = "오늘 날씨";
    if (true) {
        const c = "if문 내에서 선언된 변수";
        console.log(b);
        console.log(c);
    }
}

getWeatherData();

console.clear();
// 함수 파라메터
function add(a, b) {
    let sum = a + b;
    return sum; // return a + b;
}

let result = add(10, 20);
console.log(result);

