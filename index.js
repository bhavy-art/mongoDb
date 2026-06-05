const mongoose = require('mongoose');

// mongoose.connect("mongodb://127.0.0.1:27017/test");

main()
    .then(()=>{
        console.log("connection successful");
    })
    .catch((err) => console.log(err));

    async function main() {
        await mongoose.connect("mongodb://127.0.0.1:27017/test");
    }

    const userSchema = new mongoose.Schema({
        name: String,
        email: String,
        age: Number,
    });

    const User = mongoose.model("User",userSchema);
    // const Employee = mongoose.model("Employee",userSchema);

    // // Insert One
    // const user1 = new User({
    //     name: "Bhavy",
    //     email: "bhvay38@gmail.com",
    //     age: 18,
    // });

    // user1.save();

    // const user2 = new User({
    //     name: "aman",
    //     email: "aman23@gmail.com",
    //     age: 19,
    // });

    // user2.save().then((res)=>{
    //     console.log(res);
    // })
    // .catch((err)=>{
    //     console.log(err);
    // });



    // insert Many
    // User.insertMany([
    //     {name: "rohit", email: "rohit12@gmail.com", age: 12},
    //     {name: "kapil", email: "kapil12@gmail.com", age: 15},
    //     {name: "ansh", email: "ansh12@gmail.com", age: 14},
    // ]).then((res)=>{
    //     console.log(res);
    // });


    // find function
    // User.find({})
    //     .then((res)=>{
    //         console.log(res);
    //     }).catch((err)=>{
    //         console.log(err);
    //     });


    // find function with condition
    // User.find({age: {$gt: 15}})
    //     .then((res)=>{
    //         console.log(res);
    //     }).catch((err)=>{
    //         console.log(err);
    //     });

    // find only a single item using index
        // User.find({age: {$gt: 15}})
        // .then((res)=>{
        //     console.log(res[2]);
        // }).catch((err)=>{
        //     console.log(err);
        // });

        // find only the name of a person on a specfic index
        //  User.find({age: {$gt: 15}})
        // .then((res)=>{
        //     console.log(res[2].name);
        // }).catch((err)=>{
        //     console.log(err);
        // });

        // using findOne function
        //  User.findOne({age: {$gt: 15}})
        // .then((res)=>{
        //     console.log(res);
        // }).catch((err)=>{
        //     console.log(err);
        // });

        // findOne by id only
        //  User.findOne({_id: "6a2134e5ba3ee2dc3158ebd9"})
        // .then((res)=>{
        //     console.log(res);
        // }).catch((err)=>{
        //     console.log(err);
        // });

        // now find by using findById function
        //  User.findById("6a2134e5ba3ee2dc3158ebd9")
        // .then((res)=>{
        //     console.log(res);
        // }).catch((err)=>{
        //     console.log(err);
        // });


        // UpdateOne function
        // User.updateOne({name: "aman"},{age: 22})
        // .then((res)=>{
        //     console.log(res)
        // }).catch((err)=>{
        //     console.log(err);
        // });

        // updateMany function
        // User.updateMany({age: {$gt: 18}},{age: 25})
        // .then((res)=>{
        //     console.log(res)
        // }).catch((err)=>{
        //     console.log(err);
        // });



        // findOneAndUpdate function
        // User.findOneAndUpdate({name: "aman"},{age: 35})
        // .then((res)=>{
        //     console.log(res)
        // }).catch((err)=>{
        //     console.log(err);
        // });

        // we can also use new: true as a option
        // User.findOneAndUpdate({name: "aman"},{age: 55},{new: true})
        // .then((res)=>{
        //     console.log(res)
        // }).catch((err)=>{
        //     console.log(err);
        // });


        // findByIdAndUpdate function
        // User.findByIdAndUpdate("6a2134e5ba3ee2dc3158ebd8",{age: 35},{new: true})
        // .then((res)=>{
        //     console.log(res)
        // }).catch((err)=>{
        //     console.log(err);
        // });



        // deleteOne function
        // User.deleteOne({name: "kapil"})
        // .then((res)=>{
        //     console.log(res);
        // }).catch((err)=>{
        //     console.log(err);
        // });


        // deleteMany function
        //  User.deleteMany({age: {$gt: 18}})
        // .then((res)=>{
        //     console.log(res);
        // }).catch((err)=>{
        //     console.log(err);
        // });



        // findByIdAndDelete function
        //  User.findByIdAndDelete("6a21316499e86bdb0568dbdd")
        // .then((res)=>{
        //     console.log(res);
        // }).catch((err)=>{
        //     console.log(err);
        // });


        // findOneAndDelete function
        User.findOneAndDelete({name: "ansh"})
        .then((res)=>{
            console.log(res);
        }).catch((err)=>{
            console.log(err);
        });