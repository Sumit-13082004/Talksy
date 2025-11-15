import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useOnboarding } from "../hooks/useOnboarding.js";
import { useAuthUser } from "../hooks/useAuthUser.js";
import toast from "react-hot-toast";

const OnboardingPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: onboarding, isPending, isError, error } = useOnboarding();
  const { data: authData } = useAuthUser();

  const authUser = authData?.user;
  const profilePic = authUser?.profilePic;

  const [formData, setFormData] = useState({
    fullName: authData?.user.fullName || "",
    bio: "",
    nativeLanguage: "",
    learningLanguage: "",
    location: "",
  });

  const [formErrors, setFormErrors] = useState({});

  // Language options
  const languages = [
    "English",
    "Spanish",
    "French",
    "German",
    "Portuguese",
    "Italian",
    "Japanese",
    "Chinese",
    "Korean",
    "Arabic",
    "Hindi",
    "Russian",
    "Dutch",
    "Swedish",
    "Polish",
  ];

  // Location options
  const locations = [
    "North America",
    "South America",
    "Europe",
    "Africa",
    "Asia",
    "Oceania",
    "Middle East",
  ];

  const validateForm = () => {
    const errors = {};

    if (!formData.fullName.trim()) {
      errors.fullName = "Full name is required";
    }

    if (!formData.bio.trim()) {
      errors.bio = "Bio is required";
    } else if (formData.bio.length < 10) {
      errors.bio = "Bio must be at least 10 characters";
    }

    if (!formData.nativeLanguage) {
      errors.nativeLanguage = "Please select your native language";
    }

    if (!formData.learningLanguage) {
      errors.learningLanguage = "Please select a language you want to learn";
    }

    if (formData.nativeLanguage === formData.learningLanguage) {
      errors.learningLanguage = "Learning language must be different from native language";
    }

    if (!formData.location) {
      errors.location = "Please select your location";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user changes value
    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onboarding(formData, {
      onSuccess: async () => {
        // Invalidate auth query to refetch and get the updated authenticated user
        toast.success("Profile completed successfully!");
        await queryClient.invalidateQueries({ queryKey: ["authUser"] });
        // navigate("/");
      },
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#11257f] mb-2">Talksy</h1>
            <p className="text-[#9956f0]">Complete your profile</p>
            {/* Profile Picture */}
            {profilePic && (
              <div className="mt-4 flex justify-center">
                <img
                  src={profilePic}
                  alt="Profile"
                  className="w-20 h-20 rounded-full object-cover border-4 border-blue-500"
                />
              </div>
            )}
          </div>

          {/* Error Message */}
          {isError && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm font-medium">
                {error?.response?.data?.message || "Something went wrong. Please try again."}
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full px-4 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${formErrors.fullName ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {formErrors.fullName && (
                <p className="text-red-500 text-xs mt-1">{formErrors.fullName}</p>
              )}
            </div>

            {/* Bio */}
            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">
                Bio
              </label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
                rows="3"
                className={`w-full px-4 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none ${formErrors.bio ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {formErrors.bio && (
                <p className="text-red-500 text-xs mt-1">{formErrors.bio}</p>
              )}
            </div>

            {/* Languages side-by-side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Native Language */}
              <div>
                <label htmlFor="nativeLanguage" className="block text-sm font-medium text-gray-700 mb-1">
                  My Current Language
                </label>
                <select
                  id="nativeLanguage"
                  name="nativeLanguage"
                  value={formData.nativeLanguage}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${formErrors.nativeLanguage ? "border-red-500" : "border-gray-300"
                    }`}
                >
                  <option value="">Select your language</option>
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
                {formErrors.nativeLanguage && (
                  <p className="text-red-500 text-xs mt-1">{formErrors.nativeLanguage}</p>
                )}
              </div>

              {/* Learning Language */}
              <div>
                <label htmlFor="learningLanguage" className="block text-sm font-medium text-gray-700 mb-1">
                  Language to Learn
                </label>
                <select
                  id="learningLanguage"
                  name="learningLanguage"
                  value={formData.learningLanguage}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${formErrors.learningLanguage ? "border-red-500" : "border-gray-300"
                    }`}
                >
                  <option value="">Select language to learn</option>
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
                {formErrors.learningLanguage && (
                  <p className="text-red-500 text-xs mt-1">{formErrors.learningLanguage}</p>
                )}
              </div>
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <select
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={`w-full px-4 py-2 text-black border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${formErrors.location ? "border-red-500" : "border-gray-300"
                  }`}
              >
                <option value="">Select your location</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              {formErrors.location && (
                <p className="text-red-500 text-xs mt-1">{formErrors.location}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-linear-to-r from-blue-500 to-purple-600 text-white font-semibold py-2 rounded-lg hover:from-blue-600 hover:to-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed mt-6 cursor-pointer"
            >
              {isPending ? "Completing Profile..." : "Complete Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;