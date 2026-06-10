import imageKit from "../config/imagekit.js";

export const uploadFile = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please upload images",
      });
    }

    const uploadPromises = req.files.map((file) =>
      imageKit.upload({
        file: file.buffer,
        fileName: `${Date.now()}-${file.originalname}`,
      })
    );

    const uploadedFiles = await Promise.all(uploadPromises);

    res.status(200).json({
      success: true,
      message: "Images uploaded successfully",
      imageUrls: uploadedFiles.map((file) => file.url),
    });
  } catch (error) {
    console.log("Upload Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};