import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button, {
  ButtonProps,
} from "@atomic/ui/button/default/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import styles from "./VerificationForm.module.scss";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

const verificationSchema = z.object({
  token: z.string().min(1, "Verification code is required"),
});

export type TVerificationForm = z.infer<typeof verificationSchema>;
const verificationFormDefault: TVerificationForm = {
  token: "",
};

interface VerificationFormProps {
  onSubmit: (data: TVerificationForm) => void;
  loading?: boolean;
  buttonText?: string;
  buttonProps?: Omit<ButtonProps, "children">;
  verifyBtnPosition?: "top" | "button";
}

const VerificationForm = ({
  onSubmit,
  loading = false,
  buttonText = "Verify",
  buttonProps,
  verifyBtnPosition = "button",
}: VerificationFormProps) => {
  const methods = useForm<TVerificationForm>({
    resolver: zodResolver(verificationSchema),
    defaultValues: verificationFormDefault,
  });

  return (
    <FormProvider {...methods}>
      <div className={styles.auth__container}>
        <form className={styles.form} onSubmit={methods.handleSubmit(onSubmit)}>
          {verifyBtnPosition === "top" && (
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
            placeholder="Verification Code"
            type="number"
            autoComplete="off"
            name="token"
            // label="Token"
          />
          {verifyBtnPosition === "button" && (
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

export default VerificationForm;
