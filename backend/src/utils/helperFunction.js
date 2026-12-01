const validateUpdateProfile = (data) => {
  console.log("🚀 ~ validateUpdateProfile ~ data:", data, Object.keys(data));
  const allowedFields = ["firstName", "lastName", "gender", "photourl", "skills", "location", "dob"];
  const validate = Object.keys(data).every((field) =>
    allowedFields.includes(field),
  );
  return validate;
};

module.exports = {
  validateUpdateProfile,
};
