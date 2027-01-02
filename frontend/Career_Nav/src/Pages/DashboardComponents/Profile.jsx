import React, { useState, useRef } from "react";
import "./Profile.css";
import LeftNavBar from "./LeftNavBar.jsx";
const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef(null);
  const [profile, setProfile] = useState({
    photo: "https://placehold.net/avatar.png",
    fullName: "Shankhadeep Bhowmik",
    email: "shankhadeep123@gmail.com",
    location: "",
    gender: "",
  });
  const [education, setEducation] = useState({
    college: "",
    university: "",
    degree: "",
    degreeYear: "",
    tenthBoard: "",
    tenthYear: "",
    tenth: "",
    twelfthBoard: "",
    twelfthYear: "",
    twelfth: "",
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleEducationChange = (e) => {
    const { name, value } = e.target;
    setEducation((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfile((prev) => ({ ...prev, photo: imageUrl }));
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    console.log("Saved Profile: ", profile);
    console.log("Saved Education: ", education);
  };

  return (
    <div className="profileContainer">
      <LeftNavBar />
      <div className="profileContent">
        <header className="profileHeader">
          <h2 className="profileHeading">Profile</h2>
          {!isEditing && (
            <button
              type="button"
              className="edit-btn"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </button>
          )}
        </header>
        <div className="profileTop">
          <form onSubmit={handleSave} className="profile-form">
            <div className="photoSection">
              <img
                src={profile.photo}
                alt="Profile Photo"
                className="profile-avatar"
              />
              {isEditing && (
                <>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current.click()}
                    className="change-photo-btn"
                  >
                    Change Photo
                  </button>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handlePhotoChange}
                    className="hidden-input"
                  />
                </>
              )}
            </div>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleProfileChange}
                  className="form-input"
                />
              ) : (
                <p className="profile-text font-medium">{profile.fullName}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  className="form-input"
                />
              ) : (
                <p className="profile-text font-medium">{profile.email}</p>
              )}
            </div>
            {/* Education Section */}
            <div className="educationSection">
              <h3 className="sectionHeading">Education</h3>

              {/* College Information */}
              <div className="educationCard">
                <h4>College / University</h4>

                <div className="form-group">
                  <label className="form-label">College Name</label>

                  {isEditing ? (
                    <input
                      type="text"
                      name="college"
                      value={education.college}
                      onChange={handleEducationChange}
                      className="form-input"
                    />
                  ) : (
                    <p className="profile-text">
                      {education.college || "Not added"}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">University</label>

                  {isEditing ? (
                    <input
                      type="text"
                      name="university"
                      value={education.university}
                      onChange={handleEducationChange}
                      className="form-input"
                    />
                  ) : (
                    <p className="profile-text">
                      {education.university || "Not added"}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Degree</label>

                  {isEditing ? (
                    <input
                      type="text"
                      name="degree"
                      value={education.degree}
                      onChange={handleEducationChange}
                      className="form-input"
                    />
                  ) : (
                    <p className="profile-text">
                      {education.degree || "Not added"}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Graduation Year</label>

                  {isEditing ? (
                    <input
                      type="number"
                      name="degreeYear"
                      value={education.degreeYear}
                      onChange={handleEducationChange}
                      className="form-input"
                    />
                  ) : (
                    <p className="profile-text">
                      {education.degreeYear || "Not added"}
                    </p>
                  )}
                </div>
              </div>

              {/* 10th Standard */}
              <div className="educationCard">
                <h4>10th Standard</h4>

                <div className="form-group">
                  <label className="form-label">Board</label>

                  {isEditing ? (
                    <input
                      type="text"
                      name="tenthBoard"
                      value={education.tenthBoard}
                      onChange={handleEducationChange}
                      className="form-input"
                    />
                  ) : (
                    <p className="profile-text">
                      {education.tenthBoard || "Not added"}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Passing Year</label>

                  {isEditing ? (
                    <input
                      type="number"
                      name="tenthYear"
                      value={education.tenthYear}
                      onChange={handleEducationChange}
                      className="form-input"
                    />
                  ) : (
                    <p className="profile-text">
                      {education.tenthYear || "Not added"}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Percentage</label>

                  {isEditing ? (
                    <input
                      type="number"
                      name="tenth"
                      value={education.tenth}
                      onChange={handleEducationChange}
                      min="0"
                      max="100"
                      className="form-input"
                    />
                  ) : (
                    <p className="profile-text">
                      {education.tenth ? `${education.tenth}%` : "Not added"}
                    </p>
                  )}
                </div>
              </div>

              {/* 12th Standard */}
              <div className="educationCard">
                <h4>12th Standard</h4>

                <div className="form-group">
                  <label className="form-label">Board</label>

                  {isEditing ? (
                    <input
                      type="text"
                      name="twelfthBoard"
                      value={education.twelfthBoard}
                      onChange={handleEducationChange}
                      className="form-input"
                    />
                  ) : (
                    <p className="profile-text">
                      {education.twelfthBoard || "Not added"}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Passing Year</label>

                  {isEditing ? (
                    <input
                      type="number"
                      name="twelfthYear"
                      value={education.twelfthYear}
                      onChange={handleEducationChange}
                      className="form-input"
                    />
                  ) : (
                    <p className="profile-text">
                      {education.twelfthYear || "Not added"}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Percentage</label>

                  {isEditing ? (
                    <input
                      type="number"
                      name="twelfth"
                      value={education.twelfth}
                      onChange={handleEducationChange}
                      min="0"
                      max="100"
                      className="form-input"
                    />
                  ) : (
                    <p className="profile-text">
                      {education.twelfth
                        ? `${education.twelfth}%`
                        : "Not added"}
                    </p>
                  )}
                </div>
              </div>
            </div>
            {isEditing && (
              <div className="button-group">
                <button type="submit" className="btn-save">
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="btn-cancel"
                >
                  Cancel
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
