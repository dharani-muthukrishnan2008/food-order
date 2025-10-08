function startOrder(){
try{
let name=prompt("Enter your name:","dharu");
if(name===null || name.trim()===""){
    alert("Name not entered.Exiting...");
}else{
    let userconfirm=confirm("Hello"+" "+name+"! Do you want to order food?"); 
    if(userconfirm==false){
        alert("Goodbye! See you next time!");
    }else{
    const menu = {
    1: { name: "Pizza", price: 150 },
    2: { name: "Burger", price: 100 },
    3: { name: "Sandwich", price: 80 }
    };
    let menutext='Menu:\n';
    for(let key in menu){
    menutext += key+ "=" +menu[key].name+ "-" +menu[key].price+"Rs\n";
    }
    //show the menu to user
    let choice=Number(prompt(menutext+"\nEnter the number of your choice:"));
    if (!menu[choice]) {
            alert("Invalid choice!");
    } else {
            alert("You selected: " + menu[choice].name + " for " + menu[choice].price + "Rs");
    
    let quantity=Number(prompt("Enter the quantity:"));
    if(isNaN(quantity) || quantity<1){
    alert("Invalid quantity!");
    }else{
    let total=menu[choice].price*quantity;
    alert("Total amount:" + total + "Rs");
    let billpromise = new Promise((resolve,reject) => {
        if(total>0){
            resolve("you ordered:"+quantity+" "+menu[choice].name+" "+"for"+" "+menu[choice].price + "Rs");
        } else{
            reject("Error calculating bill!");
        }
    });
    billpromise
       .then((message) => {
        alert(message);
       })
       .catch((err) => {
        alert(err);
       });
    }
    }
    }
  }
  }catch (error) {
     alert("Something went wrong: " + error);
  }
}