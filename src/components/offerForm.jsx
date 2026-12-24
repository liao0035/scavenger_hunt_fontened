import axios from "axios";
import styles from "./offerForm.module.css";
import { useState, useEffect, useRef } from "react";
// Context
import { useAuth } from "../context/auth.context.jsx";
// icon
import uploadIcon from "../assets/upload.svg";
import closeIcon from "../assets/close.svg";
import ButtonIcon from "./ButtonIcon";

/** Offer form component */
export default function OfferForm() {
  // makes sure that when we're in development, we're using the local backend
  const BASE_URL = import.meta.env.DEV
    ? "http://localhost:4000"
    : "https://scavenger-hunt-backend-r6iw.onrender.com";

  const { token, location, getMyLocation } = useAuth();
  const [data, setData] = useState({ title: "", description: "" });
  const [files, setFiles] = useState([]);
  const [UploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (location === null) {
      getMyLocation();
    }
  }, [location]);

  const handleFileChange = (ev) => {
    const listingFiles = Array.from(ev.target.files); //takes each file and puts it into an array
    setFiles(listingFiles);
    // clear the input, so the same file can be chosen again after it was removed
    ev.target.value = "";
  };

  // removes one attached image (by position: two files can have the same name)
  const handleRemoveFile = (index) => {
    setFiles(files.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (files.length === 0) {
      alert("Please upload at least one image.");
      return;
    }
    const formattedName =
      data.title.charAt(0).toUpperCase() + data.title.slice(1).toLowerCase();
    setIsUploading(true);
    setUploadProgress(0);
    const formattedDescription =
      data.description.charAt(0).toUpperCase() +
      data.description.slice(1).toLowerCase();
    setIsUploading(true);
    setUploadProgress(0);

    const formData = new FormData(); //builds new form data object
    formData.append("title", formattedName);
    formData.append("description", formattedDescription);
    formData.append(
      "location",
      JSON.stringify({
        type: "Point",
        coordinates: location,
      }),
    );
    files.forEach((file) => {
      formData.append("images", file);
    }); // maps through the (image) files and appends each one to the form data

    try {
      const res = await axios.post(`${BASE_URL}/api/listing`, formData, {
        headers: { Authorization: `Bearer ${token}` },
        onUploadProgress: (ProgressEvent) => {
          const percent = Math.round(
            (ProgressEvent.loaded * 100) / ProgressEvent.total,
          );
          setUploadProgress(percent);
        },
      });
      console.log("create res", res.data);
      window.location.href = `/listing/${res.data.data._id}`;
    } catch (error) {
      console.error(error);
      setIsUploading(false);
    }
  };

  return (
    <>
      <div className={styles.formControl}>
        <h2>Create New Listing</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="title">
                Name:
              </label>
              <input
                required
                minLength={3}
                maxLength={255}
                type="text"
                name="title"
                id="title"
                className={styles.input}
                value={data.title}
                onChange={(ev) =>
                  // sets the data for title into our state variable
                  // it spreads the already existing data and only overrides the title with whatever the user is typing
                  setData({
                    ...data,
                    title: ev.target.value,
                  })
                }
              />
            </div>
            {/* as the user types in the input, we set the value of the specific input in setData */}
            <div className={styles.field}>
              <label className={styles.label} htmlFor="description">
                Description:
              </label>
              <textarea
                required
                minLength={3}
                maxLength={255}
                name="description"
                id="description"
                rows={4}
                className={`${styles.input} ${styles.textarea}`}
                value={data.description}
                onChange={(ev) =>
                  setData({
                    ...data,
                    description: ev.target.value,
                  })
                }
              ></textarea>
            </div>
          </div>

          <div className={styles.btnGroup}>
            {/* a real button, so keyboard users can open the file picker */}
            <button
              type="button"
              className="btn--outline"
              onClick={() => fileInputRef.current.click()}
            >
              Upload image
              <ButtonIcon src={uploadIcon} />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              name="images"
              id="image"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className={styles.hiddenInput}
            />

            <button disabled={isUploading}>
              {isUploading ? "Uploading..." : "Offer your list"}
            </button>
          </div>

          {files.length > 0 && (
            <ul className={styles.fileList}>
              {files.map((file, idx) => (
                <li key={`${file.name}-${idx}`} className={styles.fileItem}>
                  <strong className={styles.fileName}>
                    {file.name} is attached
                  </strong>
                  <button
                    type="button"
                    className={styles.removeButton}
                    aria-label={`Remove ${file.name}`}
                    onClick={() => handleRemoveFile(idx)}
                    disabled={isUploading}
                  >
                    <ButtonIcon src={closeIcon} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {isUploading && (
            <>
              <div className={styles.progress}>
                uploading: {UploadProgress}%
              </div>
              <progress
                value={UploadProgress}
                max="100"
                style={{ width: "100%" }}
              />
            </>
          )}
        </form>
      </div>
    </>
  );
}
