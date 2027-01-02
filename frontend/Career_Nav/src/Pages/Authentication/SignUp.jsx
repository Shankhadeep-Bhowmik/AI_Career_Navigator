import { useState } from "react";
import { useForm} from "react-hook-form";
import { Link, useNavigate} from "react-router-dom";
import "./SignUp.css";
import {signInWithPopup} from "firebase/auth";
import {auth, googleProvider} from "../../firebase";


const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordValue = watch("password");

  const show = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
              <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
              <path fillRule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z" clipRule="evenodd" />
              </svg>;
  const hide = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
              <path d="M3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18ZM22.676 12.553a11.249 11.249 0 0 1-2.631 4.31l-3.099-3.099a5.25 5.25 0 0 0-6.71-6.71L7.759 4.577a11.217 11.217 0 0 1 4.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113Z" />
              <path d="M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0 1 15.75 12ZM12.53 15.713l-4.243-4.244a3.75 3.75 0 0 0 4.244 4.243Z" />
              <path d="M6.75 12c0-.619.107-1.213.304-1.764l-3.1-3.1a11.25 11.25 0 0 0-2.63 4.31c-.12.362-.12.752 0 1.114 1.489 4.467 5.704 7.69 10.675 7.69 1.5 0 2.933-.294 4.242-.827l-2.477-2.477A5.25 5.25 0 0 1 6.75 12Z" />
              </svg>

  const onSubmit = (data) => {
    console.log(data);
    navigate("/signin");
  }

  const handleGoogleSignUp = async() => {
    setAuthError("");
    try {
      await signInWithPopup(auth,googleProvider);
      navigate("/dashboard");
    } catch (error) {
      setAuthError("Google sign in failed. Please try again.");
      console.error("Google sign in error: ",error.message);
    }
  }

  return (
    <div className="container p-[20px] flex justify-center items-center">
    <form onSubmit={handleSubmit(onSubmit)} className="form p-[15px] rounded-[7px]">
      <h1 className='text-center text-[2rem] text-gray-800 font-bold font-serif'>Sign Up</h1>
      <div className="fullNameField flex flex-col w-[100%]">
          <label htmlFor="fullName" className="font-bold">Full Name</label>
          <input
            type="text"
            id="fullName"
            placeholder="Ex: Rahul Sharma"
            className="fullNameInput"
            {...register("fullName", {
              required: "Full name is required",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters",
              },
            })}
          />
          {errors.fullName && (
            <p className="text-red-500 font-bold">{errors.fullName.message}</p>
          )}
        </div>
      <div className="emailField flex flex-col w-[100%]">
        <label htmlFor="email" className="email font-bold">Email</label>
        <input
          type="email"
          id="email"
          placeholder="Ex: xyz@gmail.com"
          className="emailInput"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Please enter valid email",
            },
          })}
        />
        {errors.email && (
          <p className="text-red-500 font-bold">{errors.email.message}</p>
        )}
      </div>

      {/* Password Field */}
      <div className="passwordField w-[100%]">
        <label htmlFor="password">Password</label>

        <div className="relative flex items-center">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            placeholder="*****"
            className="passwordInput w-[100%]"
            {...register("password", {
              required: "Password is required!",
              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                message:
                  "Must include uppercase, lowercase, number, and special character (@$!%*?&)",
              },
            })}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 cursor-pointer"
          >
            {showPassword ? show : hide }
          </button>
        </div>

        {errors.password && (
          <p className="text-red-500 font-bold">{errors.password.message}</p>
        )}
      </div>

      {/* Confirm Password Field */}
      <div className="confirmPasswordField w-[100%]">
        <label htmlFor="confirmPassword">Confirm Password</label>

        <div className="relative flex items-center">
          <input
            type={showConfirmPassword ? "text" : "password"}
            id="confirmPassword"
            placeholder="*****"
            className="passwordInput w-[100%]"
            {...register("confirmPassword", {
              required: "Confirm Password is required!",
              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                message:
                  "Must include uppercase, lowercase, number, and special character (@$!%*?&)",
              },
              validate: (value) => value === passwordValue || "Password do not match"
            })}
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 cursor-pointer"
          >
            {showConfirmPassword ? show : hide }
          </button>
        </div>

        {errors.confirmPassword && (
          <p className="text-red-500 font-bold">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <div className="buttonField">
        <button type="submit" className="realSignupBtn">
          Sign up
        </button>
      </div>

      <p className="statement">
        Already have an account? <Link to="/signin" className="text-blue-500">Login</Link>
      </p>

      <div className="divider">
        <div className="leftDiv"></div>
        <p>OR</p>
        <div className="rightDiv"></div>
      </div>

      <div className="googleBtn">
        <button type="button" onClick={handleGoogleSignUp}>Continue with Google</button>
      </div>
      {
        authError && <p className="text-red-500 font-bold text-center mt-2 bg-white p-[3px]">{authError}</p>
      }
    </form>
    </div>
  );
};

export default SignUp;
