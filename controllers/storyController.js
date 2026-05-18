import Story from "../models/Story.js";

// CREATE STORY
export const createStory = async (req, res) => {
  try {
    const { title, content, image } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content required" });
    }

    const story = await Story.create({
      title,
      content,
      image, // optional
      author: req.user._id,
    });

    res.status(201).json(story);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET ALL STORIES
export const getStories = async (req, res) => {
  try {
    // 1) Read query params
    const page = Number(req.query.page) || 1;   // default page = 1
    const limit = Number(req.query.limit) || 5; // default page size = 5

    // 2) Calculate how many docs to skip
    const skip = (page - 1) * limit;

    // 3) Total count (for frontend to know pages)
    const total = await Story.countDocuments();

    // 4) Fetch paginated data
    const stories = await Story.find()
      .populate("author", "username")
      .sort({ createdAt: -1 }) // newest first (important)
      .skip(skip)
      .limit(limit);

    // 5) Return structured response (don’t just send array)
    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: stories,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get 
export const  getMyStories = async (req,res) => {
  try{
    const stories = await Story.find({
      author : req.user._id,
    }).sort({ createdAt : -1});

    res.json({
      success : true,
      data : stories,
    });
  }catch (error){
    res.status(500).json({
      message : error.message,
    });
  }
};


// GET SINGLE STORY
export const getStoryById = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id).populate("author", "username");

    if (!story) {
      return res.status(404).json({ message: "Story not found" });
    }

    res.json(story);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE STORY
export const deleteStory = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);

    if (!story) {
      return res.status(404).json({ message: "Story not found" });
    }

    // Only author can delete
    if (story.author.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await story.deleteOne();

    res.json({ message: "Story deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Story


export const updateStory = async (req,res) => {
  try{
    const {title , content, image } = req.body;

    const story = await Story.findById(req.params.id);

    if(!story){
      return res.status(404).json({ message : "Story not found"});
    }

    if(story.author.toString() !== req.user._id.toString()){
      return res.status(401).json({ message: "Not Authorized"});
    }


    story.title = title || story.title;
    story.content = content || story.content;
    story.image = image || story.image


    const updateStory = await story.save();

    res.jason(updateStory)
  }catch(error){
    res.status(500).json({ message : error.message})
  }
};

// like system

export const toggleLike = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);

    if (!story) {
      return res.status(404).json({
        success: false,
        message: "Story not found",
      });
    }

    const userId = req.user._id.toString();

    const alreadyLiked = story.likes.some(
      (id) => id.toString() === userId
    );

    if (alreadyLiked) {
      // unlike
      story.likes = story.likes.filter(
        (id) => id.toString() !== userId
      );
    } else {
      // like
      story.likes.push(req.user._id);
    }

    await story.save();

    res.json({
      success: true,
      data: {
        likesCount: story.likes.length,
        liked: !alreadyLiked,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// comment System

export const addComment = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Comment text required",
      });
    }

    const story = await Story.findById(req.params.id);

    if (!story) {
      return res.status(404).json({
        success: false,
        message: "Story not found",
      });
    }

    story.comments.push({
      user: req.user._id,
      text,
    });

    await story.save();

    res.json({
      success: true,
      data: story.comments,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getComments = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id)
      .populate("comments.user", "username profileImage");

    if (!story) {
      return res.status(404).json({
        success: false,
        message: "Story not found",
      });
    }

    res.json({
      success: true,
      data: story.comments,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};