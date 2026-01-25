import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    let exist = await User.findOne({ email });
    if (exist) {
      return res.json({ success: false, msg: "Email already exists" });
    }

    const hashedPass = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPass,
    });

    await newUser.save();

    return res.json({ success: true, msg: "Registration successful" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, msg: "Server Error" });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    let user = await User.findOne({ email });
    if (!user) return res.json({ success: false, msg: "Invalid email" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.json({ success: false, msg: "Wrong password" });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      success: true,
      msg: "Login Successful",
      token,
      user
    });
    localStorage.setItem("token", res.data.token);

  } catch (error) {
    console.log(error);
    res.json({ success: false, msg: "Server Error" });
  }
};


export const getUserInfo = async (req, res) => {
    console.log(req.user, "In controller");

    try {
        const loggedUser = await User.findById(req.user.id)
            .select("name email address role imagePath");

        if (!loggedUser) {
            return res.status(404).send({ msg: "User not found", success: false });
        }

        res.status(200).send({
            user: loggedUser,
            success: true
        });

    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: "Server Error" });
    }
};

