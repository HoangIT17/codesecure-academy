import { useState, useRef } from "react";
import style from "./ThumbnailUploader.module.css";

//Mothod handle both absolute URL and relative path from backend
const getFullUrl = (thumb) => {
  if (!thumb) return "";
  return thumb.startsWith('http') || thumb.startsWith('data:')
    ? thumb
    : `http://localhost:8080${thumb}`;
};

const ThumbnailUploader = ({ onThumbnailChange, initialThumbnail }) => {
  const initialUrl = getFullUrl(initialThumbnail);

  const [uploadMethod, setUploadMethod] = useState(initialUrl ? "url" : "url"); 
  const [imageUrl, setImageUrl] = useState(initialUrl);
  const [previewUrl, setPreviewUrl] = useState(initialUrl);
  const fileInputRef = useRef(null);

  
  const [prevThumbnail, setPrevThumbnail] = useState(initialThumbnail);

  if (initialThumbnail !== prevThumbnail) {
    setPrevThumbnail(initialThumbnail); 
    const newUrl = getFullUrl(initialThumbnail);
    
    setUploadMethod("url");
    setImageUrl(newUrl);
    setPreviewUrl(newUrl);
  }

  // Xử lý upload bằng URL
  const handleUrlChange = (e) => {
    const url = e.target.value;
    setImageUrl(url);
    setPreviewUrl(url);
    onThumbnailChange(url);
  };

  // Xử lý upload bằng file
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onThumbnailChange(file);
    }
  };

  // Chọn phương thức upload
  const handleMethodChange = (method) => {
    setUploadMethod(method);
    setPreviewUrl("");
    setImageUrl("");
    onThumbnailChange(null);
    
    // Reset lại ô chọn file vật lý
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className={style.thumbnailUploader}>
      <label className={style.label}>Thumbnail</label>

      {/* 2 tab lựa chọn */}
      <div className={style.tabs}>
        <button
          type="button"
          className={`${style.tab} ${uploadMethod === "url" ? style.activeTab : ""}`}
          onClick={() => handleMethodChange("url")}
        >
          🔗 Image URL
        </button>
        <button
          type="button"
          className={`${style.tab} ${uploadMethod === "file" ? style.activeTab : ""}`}
          onClick={() => handleMethodChange("file")}
        >
          📁 Upload File
        </button>
      </div>

      {/* Nội dung theo phương thức chọn */}
      <div className={style.uploadArea}>
        {uploadMethod === "url" ? (
          <div className={style.urlInput}>
            <input
              type="text"
              placeholder="https://example.com/image.jpg"
              value={imageUrl || ""}
              onChange={handleUrlChange}
              className={style.input}
            />
          </div>
        ) : (
          <div className={style.fileUpload}>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className={style.fileInput}
              id="thumbnailFile"
            />
            <label htmlFor="thumbnailFile" className={style.fileLabel}>
              <i className="fa-solid fa-cloud-upload-alt"></i>
              <span>Click to upload or drag and drop</span>
              <span className={style.fileHint}>PNG, JPG, GIF up to 5MB</span>
            </label>
          </div>
        )}
      </div>

      {/* Preview Section */}
      {previewUrl && (
        <div className={style.previewSection}>
          <p className={style.previewLabel}>Course preview</p>
          <div className={style.previewImage}>
            <img src={previewUrl} alt="Thumbnail preview" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ThumbnailUploader;