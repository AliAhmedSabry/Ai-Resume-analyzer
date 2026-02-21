router.put("/profile", protect, async (req, res) => {
    const user = await User.findById(req.user._id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const { name, profilePic, currentPassword, newPassword } = req.body;

    // لو المستخدم عايز يغير الباسورد
    if (newPassword) {
        if (!currentPassword) {
            return res.status(400).json({ message: "Enter current password" });
        }

        const isMatch = await user.matchPassword(currentPassword);
        if (!isMatch) {
            return res.status(400).json({ message: "Current password is wrong" });
        }

        user.password = newPassword;
    }

    if (name) user.name = name;
    if (profilePic) user.profilePic = profilePic;

    const updatedUser = await user.save();

    res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        profilePic: updatedUser.profilePic,
    });
});
