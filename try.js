// 예외처리
// try catch finally

function parseUser(text) {
  try {
    return JSON.parse(text); // 텍스트를 JSON 객체를 반환
  } catch (error) {
    console.log("읽기 실패", error.name);
    return null;
  } finally {
    console.log("JSON 파싱 작업 종료");
  }
}

console.log(parseUser('{"name": "김칸트"}'));
console.log(parseUser('{ name : "홍길동"}'));

// Error Raise : 에러 생성
console.clear();

// 출금 (잔액, 출금요청금액)
function withdraw(balance, amount) {
  // 잔액보다 출금요청금액이 큰 경우
  if (amount > balance)
    throw new Error(`잔액이 부족합니다. (잔액: ${balance}원)`);
}

try {
  withdraw(10000, 20000);
} catch (error) {
  console.log("실패:", error.message);
}
