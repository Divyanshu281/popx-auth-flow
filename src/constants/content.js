export const ROUTES = {
  welcome: "/",
  login: "/login",
  register: "/register",
  account: "/account",
  fallback: "*",
};

export const WELCOME = {
  heading: "Welcome to PopX",
  subtext: "Lorem ipsum dolor sit amet, consectetur adipiscing elit,",
  createBtn: "Create Account",
  loginBtn: "Already Registered? Login",
};

export const LOGIN = {
  heading: "Signin to your\nPopX account",
  subtext: "Lorem ipsum dolor sit amet, consectetur adipiscing elit,",
  emailLabel: "Email Address",
  emailPlaceholder: "Enter email address",
  passwordLabel: "Password",
  passwordPlaceholder: "Enter password",
  loginBtn: "Login",
};

export const REGISTER = {
  heading: "Create your\nPopX account",
  fields: [
    { id: "fullName", label: "Full Name", placeholder: "Marry Doe", type: "text", required: true },
    { id: "phone", label: "Phone Number", placeholder: "Marry Doe", type: "tel", required: true },
    { id: "email", label: "Email Address", placeholder: "Marry Doe", type: "email", required: true },
    { id: "password", label: "Password", placeholder: "Marry Doe", type: "password", required: true },
    { id: "companyName", label: "Company Name", placeholder: "Marry Doe", type: "text", required: false },
  ],
  agencyLabel: "Are you an Agency?",
  agencyOptions: ["Yes", "No"],
  submitBtn: "Create Account",
};

export const ACCOUNT = {
  title: "Account Settings",
  name: "Marry Doe",
  email: "Marry@Gmail.Com",
  bio: "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam",
};

export const IMAGE_ALT = {
  profile: "Profile picture",
  changePhoto: "Change photo",
};

export const REQUIRED_MARK = "*";
