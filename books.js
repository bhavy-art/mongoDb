const mongoose = require("mongoose");
const { kMaxLength } = require("node:buffer");
const { type } = require("node:os");

main()
.then(()=>{
    console.log("connection sucessful");
}).catch((err)=>{
    console.log(err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}

const bookSchema = new mongoose.Schema({
    tittle: {
        type: String,
        required: true, 
        maxLength: 20,     
    },
    author: {
        type: String,
    },
    price: {
        type: Number,
        min: [1,"price is too low for amazon selling"],
    },
    discount: {
        type: Number,
        default: 0,
    },
});


const book = mongoose.model("book",bookSchema);         

// let book1 = new book({
//     tittle: "Mathematics class 12th",
//     author: "RD Sharma",
//     price: 1200,
// });
// book1
//     .save()
//     .then((res)=>{
//         console.log(res);
//     }).catch((err)=>{
//         console.log(err);
//     });


    // let book2 = new book({
    // tittle: "Mathematics class 8th",
    // author: "Ravi kumar",
    // price: 1000,
    // });
    // book2
    // .save()
    // .then((res)=>{
    //     console.log(res);
    // }).catch((err)=>{
    //     console.log(err);
    // });


//     let book3 = new book({
//     tittle: "Chemistery class 12th",
//     author: "Arihant",
//     price: 820,
// });
// book3
//     .save()
//     .then((res)=>{
//         console.log(res);
//     }).catch((err)=>{
//         console.log(err);
//     });


    let book4 = new book({
    tittle: "Gone to girl",
    author: "kashmir das",
    price: 520,
});
book4
    .save()
    .then((res)=>{
        console.log(res);
    }).catch((err)=>{
        console.log(err);
    });