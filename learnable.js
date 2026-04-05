class Food {
    static availablemeals = 50;

    constructor(name,price){
        this.name=name;
        this.price = price;
    }

    static restock(){
        Food.availablemeals++;
        console.log(`meals restocked. Totalnumber of meals ${Food.availablemeals}`);
    }

    orderFood(){
        if(Food.availablemeals > 0){
            Food.availablemeals--;
            console.log(`${this.name}ordered. Meal left: ${Food.availablemeals}`);
        }else{
            console.log("Sorry no meals available foor now");
        }
    }

}

class customer{
    static totalcustomer=0;
    constructor(name,id){
        this.name = name;
        this.id = id;
        customer.totalcustomer++;
    }

    register(){
        console.log(`${this.name} has registered`);
    }

    placeorder(food){
        console.log(`${this.name} ordered ${food.name}`);
        rice.orderFood();

    }
}

const rice = new Food("rice",3000);

const customer1=new customer("Angel");
const customer2=new customer("irouma");

customer1.register();
customer1.placeorder(rice);

customer2.register();
customer2.placeorder(rice);

Food.restock()

console.log(`Total customers: ${customer.totalcustomer}`);

