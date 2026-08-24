const bcrypt = require("bcryptjs");
const { User } = require("./models");

async function resetPassword() {

    const newPassword = "12345";

    const hash = await bcrypt.hash(newPassword, 10);

    await User.update(
        {
            password_hash: hash
        },
        {
            where:{
                email:"Mushtaq@gmail.com"
            }
        }
    );

    console.log("Password Updated Successfully");
    process.exit();

}

resetPassword();