// src/pages/admin/course-management/CourseForm.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import courseService from "../../../services/courseService";
import ThumbnailUploader from "../../../components/admin/ThumbnailUploader";
import style from "./CourseForm.module.css";

const CourseForm = ({ initialData, isEdit = false }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || null);  
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      price: initialData?.price || "",
      status: initialData?.status || "DRAFT",
    },
  });

  const handleThumbnailChange = (value) => {
    // Chỉ cần lưu lại File hoặc URL vào state để lát nữa ấn Submit gửi đi
    setThumbnail(value);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("price", data.price);
      formData.append("status", data.status);

      // Phân loại gửi link hay gửi file
      if (thumbnail instanceof File) {
        formData.append("thumbnailFile", thumbnail);
      } else if (typeof thumbnail === "string" && thumbnail) {
        formData.append("thumbnailUrl", thumbnail);
      }

      if (isEdit && initialData?.id) {
        await courseService.updateCourse(initialData.id, formData); 
        toast.success("Course updated successfully!");
      } else {
        await courseService.createCourse(formData); 
        toast.success("Course created successfully!");
      }
      navigate("/admin/courses");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={style.courseForm}>
      <div className={style.formHeader}>
        <h2>{isEdit ? "Edit Course" : "Create New Course"}</h2>
        <button
          type="button"
          className={style.backBtn}
          onClick={() => navigate("/admin/courses")}
        >
          <i className="fa-solid fa-arrow-left"></i> Back
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className={style.form}>
        <div className={style.formGrid}>
          {/* Left Column */}
          <div className={style.leftColumn}>
            <div className={style.formGroup}>
              <label className={style.label}>
                Course Title <span className={style.required}>*</span>
              </label>
              <input
                type="text"
                placeholder="e.g., Spring Boot Masterclass"
                className={`${style.input} ${errors.title ? style.inputError : ""}`}
                {...register("title", {
                  required: "Course title is required",
                  minLength: {
                    value: 5,
                    message: "Title must be at least 5 characters",
                  },
                })}
              />
              {errors.title && (
                <span className={style.errorMsg}>{errors.title.message}</span>
              )}
            </div>

            <div className={style.formGroup}>
              <label className={style.label}>Description</label>
              <textarea
                rows={5}
                placeholder="Describe the course content, objectives, and target audience..."
                className={`${style.textarea} ${errors.description ? style.inputError : ""}`}
                {...register("description", {
                  maxLength: {
                    value: 2000,
                    message: "Description cannot exceed 2000 characters",
                  },
                })}
              />
              {errors.description && (
                <span className={style.errorMsg}>{errors.description.message}</span>
              )}
            </div>

            <div className={style.formGroup}>
              <label className={style.label}>
                Price (VND) <span className={style.required}>*</span>
              </label>
              <div className={style.priceWrapper}>
                <span className={style.priceSymbol}>₫</span>
                <input
                  type="number"
                  placeholder="0"
                  className={`${style.input} ${errors.price ? style.inputError : ""}`}
                  {...register("price", {
                    required: "Price is required",
                    min: {
                      value: 0,
                      message: "Price cannot be negative",
                    },
                  })}
                />
              </div>
              {errors.price && (
                <span className={style.errorMsg}>{errors.price.message}</span>
              )}
              <p className={style.hint}>Enter 0 for free courses</p>
            </div>

            <div className={style.formGroup}>
              <label className={style.label}>Status</label>
              <select
                className={style.input} 
                {...register("status")}
                style={{ cursor: "pointer" }}
              >
                <option value="DRAFT">DRAFT </option>
                <option value="ACTIVE">ACTIVE </option>
                <option value="INACTIVE">INACTIVE</option>
              </select>
            </div>
          </div>

          <div className={style.rightColumn}>
            <ThumbnailUploader
              onThumbnailChange={handleThumbnailChange}
              initialThumbnail={initialData?.thumbnail}
            />

            
          </div>
        </div>

        <div className={style.formActions}>
          <button
            type="button"
            className={style.cancelBtn}
            onClick={() => navigate("/admin/courses")}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`${style.submitBtn} ${loading ? style.btnDisabled : ""}`}
          >
            {loading ? (
              <span className={style.btnContent}>
                <span className={style.spinner} />
                Saving...
              </span>
            ) : (
              <>
                <i className="fa-solid "></i>
                {isEdit ? "Update Course" : "Create Course"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CourseForm;