// task3

let GymMembership = () => {
  let monthly = 350;
  let total = 0;
  let months = parseInt(prompt("Enter number of months:"));
  total = months * monthly;
  console.log("Base cost (" + months + " * 350): " + total);

  let discount = 0;
  if (months >= 12) {
    discount = total * 0.15;
    total -= discount;
    console.log("Discount (15%) : " + discount);
  } else if (months >= 6) {
    discount = total * 0.10;
    total -= discount;
    console.log("Discount (10%) : " + discount);
  } else {
    console.log("No discount applied");
  }

  let addPT = confirm("Add personal training for 200?");
  if (addPT) {
    total += 200;
    console.log("Personal Training: 200");
  }

  let vat = total * 0.14;
  total += vat;
  console.log("VAT (14%): " + vat);
  console.log("Final Total: " + total);
};

// task5
let ElectricityBill = () => {
  let total = 0;

  let kwh = confirm(prompt("Enter electricity consumption in kWh:"));

  if (kwh <= 100) {
    total = kwh * 0.75;
    console.log('${kwh} kWh * 0.75');
  } else {
    total = (100 * 0.75) + ((kwh - 100) * 1.2);
    console.log('(100 * 0.75) * (${kwh - 100} * 1.2)');
  }

  let addService = confirm("Add optional service fee (5 EGP)?");
  if (addService) {
    total += 5;
    console.log("Service fee: +5 EGP");
  } else {
    console.log("No service fee added");
  }

  let vat = total * 0.14;
  total += vat;
  console.log("VAT (14%): " + vat);

  console.log("Final Bill: " + total);
};

// task7

let MobileRecharge = () => {

  let amount = parseFloat(prompt("Enter recharge amount (EGP):"));
  console.log("Entered Amount: " + amount + " EGP");

  let serviceFee = amount * 0.02;
  amount += serviceFee;
  console.log("Service Fee (2%): +" + serviceFee);

  let vat = amount * 0.14;
  amount += vat;
  console.log("VAT (14%): " + vat);

  console.log("Final Recharge Cost: " + amount + " EGP");
};


// task9

let CurrencyExchange = () => {

  let usd = parseFloat(prompt("Enter amount in USD:"));
  console.log("Entered Amount: " + usd + " USD");

  let egp = usd * 48;
  console.log(usd + " * 48 = " + egp + " EGP");

  let commission = egp * 0.03;
  egp -= commission;
  console.log("Commission (3%): " + commission + " EGP");

  console.log("Final Amount Received: " + egp + " EGP");
};



// task11

let CinemaTicket = () => {
  let price = 100;
  console.log("Base Ticket Price: 100 EGP");

  let with3D = confirm("Add 3D glasses for +20 EGP?");
  if (with3D) {
    price += 20;
    console.log("3D Glasses: +20 EGP");
  } else {
    console.log("No 3D glasses added");
  }

  let isStudent = confirm("Are you a student?");
  if (isStudent) {
    let discount = price * 0.15;
    price -= discount;
    console.log("Student Discount (15%): -" + discount);
  } else {
    console.log("No student discount applied");
  }

  let vat = price * 0.14;
  price += vat;
  console.log("VAT (14%): " + vat);

  console.log("Final Ticket Price: " + price.toFixed(2) + " EGP");
};









