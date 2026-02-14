let customerName = "Martins";
let costOfItem = 20;
let rate = 0;
let discount = 0;
let actualAmount = 0;
let message = "";

if(costOfItem <= 20){
  rate = 5;
  
}else if(costOfItem <= 50){
  rate = 10;

}else if(costOfItem <= 100){
  rate = 15;

}else if(costOfItem > 100){
  rate = 20;

}
discount = costOfItem * (rate/100);
actualAmount = costOfItem - discount;

message = `
Hi ${customerName}
Cost of item $${costOfItem}
Discount ${rate}%
You are paying $${actualAmount}
`

console.log(message)