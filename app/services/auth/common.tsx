export type LoginField = "email" | "password";
export type RegisterField = "email" | "password" | "confirmPassword";

export type SecureField = "password" | "confirmPassword";

export type LoginType = {
  email: string;
  password: string;
};
export type RegisterType = {
  email: string;
  password: string;
  confirmPassword: string;
};

export type ForgotType = {
  password: string;
  confirmPassword: string;
};

type validateProps<T> = {
  name: keyof T;
  value: string;
  setError: React.Dispatch<React.SetStateAction<T>>;
  error: T;
  form: T;
};
export const handleValidate = <T extends LoginType | RegisterType | ForgotType>({
  name,
  value,
  setError,
  form,
}: validateProps<T>) => {
  if (name === "email") {
    const pattern = /^[a-zA-Z0-9]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
    if (value === "") {
      setError((prev) => ({
        ...prev,
        email: "",
      }));
      return;
    }
    if (!pattern.test(value)) {
      setError((prev) => ({
        ...prev,
        email: "invalid fromat",
      }));
    } else {
      setError((prev) => ({
        ...prev,
        email: "",
      }));
    }
  }
  if (name === "password") {
    console.log("vlaue", !/[a-z]/.test(value));
    if (value === "") {
      setError((prev) => ({
        ...prev,
        password: "",
      }));
      return;
    }
    if (!/[a-z]/.test(value)) {
      setError((prev) => ({
        ...prev,
        password: "lowercase required",
      }));
      return;
    }
    if (!/[A-Z]/.test(value)) {
      setError((prev) => ({
        ...prev,
        password: "upperCase required",
      }));
      return;
    }
    if (!/[0-9]/.test(value)) {
      setError((prev) => ({
        ...prev,
        password: "1 digit required",
      }));
      return;
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
      setError((prev) => ({
        ...prev,
        password: "special character Required ",
      }));
      return;
    }
    if (value.length < 8) {
      setError((prev) => ({
        ...prev,
        password: "Min 8 characters",
      }));
      return;
    } else {
      setError((prev) => ({
        ...prev,
        password: "",
      }));
    }
    if ("confirmPassword" in form) {
      // if (form.confirmPassword === "") {
      //   setError((prev) => ({
      //     ...prev,
      //     confirmPassword: "",
      //   }));
      //   return;
      // }
      if (value !== form.confirmPassword) {
        setError((prev) => ({
          ...prev,
          confirmPassword: "password is not same",
        }));
      } else {
        setError((prev) => ({
          ...prev,
          confirmPassword: "",
        }));
      }
    }
  }
  if (name === "confirmPassword") {
    if (form.password !== value) {
      setError((prev) => ({
        ...prev,
        confirmPassword: "passsword is not same",
      }));
    } else {
      setError((prev) => ({
        ...prev,
        confirmPassword: "",
      }));
    }
  }
};
