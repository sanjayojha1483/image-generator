import React, { useRef, useState } from "react";
import "./ImageGenerator.css";
import default_image from "../Assets/default_image.svg";

const ImageGenerator = () => {
  const [image_url, setimage_url] = useState("/");
  const inputRef = useRef(null);
  const  [loading, setloading] = useState(false);

  const imageGenerator = async () => {
  const prompt = inputRef.current.value.trim();
  if (prompt === "") {
    alert("Please enter a prompt!");
    return;
  }
  setloading(true);

  const formData = new FormData();
  formData.append("prompt", prompt);
  formData.append("output_format", "png");

  try {
    const response = await fetch("https://api.stability.ai/v2beta/stable-image/generate/core", {
      method: "POST",
      headers: {
        "Authorization": `Bearer sk-E25GqJeyDFnOT5Ul0YAoBvsbTS2d6URALBQJ7cWZE272BhQ2`,
        "Accept": "image/*" // ✅ सही header
        // ⚠️ "Content-Type" **नहीं** डालना — browser खुद set करेगा with boundary
      },
      body: formData
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Stability API Error:", errorText);
      throw new Error("Image generation failed");
    }

    const imageBlob = await response.blob();
    const imageObjectURL = URL.createObjectURL(imageBlob);
    setimage_url(imageObjectURL);
  } catch (error) {
    console.error("Error calling Stability AI API:", error);
    alert("Something went wrong. Check console for details.");
  }
  setloading(false);
};


  return (
    <div className="ai-image-generator">
      <div className="header">
        Ai image <span>generator</span>
      </div>
      <div className="img-loading">
        <div className="image">
          <img
            src={image_url === "/" ? default_image : image_url}
            alt="Generated"
          />
          <div className="loading">
            <div className={loading?"loading-bar-full":"loading-bar"}>
              <div className={loading?"loading-text":"display-none"}>Loading...</div>
            </div>
          </div>
        </div>
      </div>
      <div className="search-box">
        <input
          type="text"
          ref={inputRef}
          className="search-input"
          placeholder="Describe What You Want To See"
        />
        <div className="generate-btn" onClick={imageGenerator}>
          Generate
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
