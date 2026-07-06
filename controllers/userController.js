export const getProfile = async (req,res) => {
    try{
        res.json({
            success : true,
            data : {
                _id : req.user._id,
                username : req.user.username,
                email : req.user.email,
                profileImage : req.user.profileImage || "",
                bio : req.user.bio,
                followers : req.user.followers,
                following : req.user.following
            },
        });
    }catch (error) {
        res.status(500).json({ success: false, message : error.message});
    }
};


import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";

export const updateProfile = async (req, res) => {
  try {
    const { username, profileImage } = req.body;

    const user = await User.findById(req.user._id);

      if (typeof username === "string" && username.trim() !== "") {
        user.username = username.trim();
      }
    if (profileImage) {
      user.profileImage = profileImage;
    }

    await user.save();

    res.json({
      success: true,
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
        profileImage: user.profileImage,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const toggleFollowUser =
  async (req, res) => {

    try {

      const currentUserId =
        req.user._id;

      const targetUserId =
        req.params.id;

      // PREVENT SELF FOLLOW
      if (
        currentUserId.toString() ===
        targetUserId
      ) {

        return res.status(400).json({
          success: false,
          message:
            "You cannot follow yourself",
        });
      }

      // FIND USERS
      const currentUser =
        await User.findById(
          currentUserId
        );

      const targetUser =
        await User.findById(
          targetUserId
        );

      // CHECK TARGET USER
      if (!targetUser) {

        return res.status(404).json({
          success: false,
          message:
            "User not found",
        });
      }

      // CHECK IF ALREADY FOLLOWING
      const isFollowing =
        currentUser.following.includes(
          targetUserId
        );

      // =========================
      // UNFOLLOW
      // =========================
      if (isFollowing) {

        currentUser.following =
          currentUser.following.filter(
            (id) =>
              id.toString() !==
              targetUserId
          );

        targetUser.followers =
          targetUser.followers.filter(
            (id) =>
              id.toString() !==
              currentUserId.toString()
          );

        await currentUser.save();

        await targetUser.save();

        return res.json({
          success: true,
          following: false,
          followersCount:
            targetUser.followers.length,
        });
      }

      // =========================
      // FOLLOW
      // =========================
      currentUser.following.push(
        targetUserId
      );

      targetUser.followers.push(
        currentUserId
      );

      await currentUser.save();

      await targetUser.save();

      res.json({
        success: true,
        following: true,
        followersCount:
          targetUser.followers.length,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
  export const updateUsername = async (req, res) => {
  try {

    const { username } = req.body;

    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.username = username;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Username updated",
      username: user.username,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
export const updateBio = async (req, res) => {
  try {

    const { bio } = req.body;

    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.bio = bio;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Bio updated successfully",
      bio: user.bio,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
export const updateProfileImage =
  async (req, res) => {

    try {

      const {
        profileImage,
      } = req.body;

      const user =
        await User.findById(
          req.user._id
        );

      if (!user) {

        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      user.profileImage =
        profileImage;

      await user.save();

      res.status(200).json({
        success: true,
        message:
          "Profile image updated",
        profileImage:
          user.profileImage,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  }; 
  

export const uploadProfileImage =
  async (req, res) => {

    try {

      const file =
        req.file;

      if (!file) {

        return res.status(400).json({
          success: false,
          message:
            "No image selected",
        });
      }
      console.log("USER:", req.user);
      console.log("FILE:", req.file);

      const result =
        await cloudinary.uploader.upload(
          file.path,
          {
            folder:
              "storyverse/profile",
          }
        );

      const user =
        await User.findById(
          req.user._id
        );

      user.profileImage =
        result.secure_url;

      await user.save();

      res.json({
        success: true,
        profileImage:
          result.secure_url,
      });

    }catch (error) {

      console.log("UPLOAD ERROR:");
      console.log(error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }; 