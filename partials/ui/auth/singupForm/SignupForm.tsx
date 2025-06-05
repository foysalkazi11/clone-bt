import { useForm, FormProvider } from "react-hook-form";
import styles from "./SignupForm.module.scss";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Button, {
  ButtonProps,
} from "@atomic/ui/button/default/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(5),
});
export type TSignupForm = z.infer<typeof signUpSchema>;
const signUpFormDefault: TSignupForm = {
  email: "",
  password: "",
};

interface SignupFormProps {
  onSubmit: (data: TSignupForm) => void;
  buttonText?: string;
  loading?: boolean;
  buttonProps?: Omit<ButtonProps, "children">;
  signupBtnPosition?: "top" | "button";
}

const SignupForm = ({
  onSubmit,
  buttonText = "Submit",
  loading = false,
  buttonProps,
  signupBtnPosition = "button",
}: SignupFormProps) => {
  const methods = useForm<TSignupForm>({
    resolver: zodResolver(signUpSchema),
    defaultValues: signUpFormDefault,
  });
  const searchParams = useSearchParams();

  const signupEmail =
    searchParams.get("signupEmail") || searchParams.get("email");

  useEffect(() => {
    if (signupEmail) {
      methods?.setValue("email", signupEmail);
    }
  }, [signupEmail, methods]);
  return (
    <FormProvider {...methods}>
      <div className={styles.auth__container}>
        <form className={styles.form} onSubmit={methods.handleSubmit(onSubmit)}>
          {signupBtnPosition === "top" && (
            <div className="flex items-center justify-center mt-4">
              <Button
                variant="contained"
                color="primary"
                butSize="lg"
                type="submit"
                disabled={loading}
                {...buttonProps}
              >
                {loading ? <Spinner /> : buttonText}
              </Button>
            </div>
          )}

          <Textfield
            placeholder="Your email"
            type="email"
            autoComplete="off"
            name="email"
            // label="Email"
          />
          <Textfield
            placeholder="Password"
            type="password"
            autoComplete="off"
            name="password"
            // label="Password"
          />
          {signupBtnPosition === "button" && (
            <div className="flex items-center justify-center mt-4">
              <Button
                variant="contained"
                color="primary"
                butSize="lg"
                type="submit"
                disabled={loading}
                {...buttonProps}
              >
                {loading ? <Spinner /> : buttonText}
              </Button>
            </div>
          )}
        </form>
      </div>
    </FormProvider>
  );
};

export default SignupForm;
