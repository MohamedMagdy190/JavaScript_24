let MakeNewOrder = ()=>{
let price = 0;
let size = prompt('Please select coffe size => "S","M","L"');
 if(size == "S"){
    price = 45;
} else if(size == "M"){
  price = 55;
} else if(size == "L"){
  price = 65;
}

console.log('Cup Size is : ' + size + 'Price is : ' + price);

let withMilk = confirm('Add Extra Milk');
if(withMilk == true){
   price += 5; 
   console.log('Extra Milk : +5');
}

let withSyurp = confirm('Add Extra Syurp');
if(withSyurp == true){
   price += 7; 
   console.log('Extra Syurp : +7');
}

let withExtraShoot = confirm('Add Extra Shoot?');
if(withExtraShoot == true){
   price += 10; 
   console.log('Extra ExtraShoot : +10');
}
let isStudent = confirm('Are you Student ?');
if(isStudent == true){
    let discount = price* (20/100);
    price =price - discount;
    console.log('Discount Value is : - ' + discount);
}

let vat = price * (14/100);
price = price +vat;
console.log('Final Price After 14% Vat is : ' + price);
};

