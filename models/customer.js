const mongoose=require("mongoose");


main().then(()=>{
    console.log("connected to database");
})
.catch((err)=>{
    console.log("error connecting to db", err);
})

async function main(params) {
 await mongoose.connect("mongodb://localhost:27017/mernstack");   
}

const orderSchema=new mongoose.Schema({
    item:String,
    price:Number,
});

const customerSchema=new mongoose.Schema({
    name:String,
    orders:[{type:mongoose.Schema.Types.ObjectId, ref:"Order"}],
});

const Customer=mongoose.model("Customer",customerSchema);
const Order=mongoose.model("Order",orderSchema);

// const addCustomer=async()=>{
//     let customer=new Customer({
//         name:"Aman Kumar",
//     });
//     let order1=await Order.findOne({item:"Keyboard"});
//     let order2=await Order.findOne({item:"Mouse"});
//     console.log(order1,order2);
//     customer.orders.push(order1);
//     customer.orders.push(order2);

//     let result=await customer.save();
//     console.log(result);
// }
// addCustomer();

const addCust=async()=>{
    let customer=new Customer({
        name:"Rahul Kumar"
    });
    let newOrder=new Order({
        item:"Pizza",
        price:250,
    });
    customer.orders.push(newOrder);
    await newOrder.save();
    await customer.save();
    console.log("new customer is added");
}
// addCust();
let deleteCust=async()=>{
    let result=await Customer.findByIdAndDelete("69f648a81ffd5cffd04841ba");
    console.log(result);
}
deleteCust();



// const addOrders=async(params)=>{
//     await Order.deleteMany({});
//     const result=await Order.insertMany([
//         {item:"Laptop", price:1000},
//         {item:"Mouse", price:25},
//         {item:"Keyboard", price:75},
//     ])
//     console.log(result);
// };
// addOrders();