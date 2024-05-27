import { Button } from '@radix-ui/themes';

const GoToSignupTextBox = () => {
  return (
    <div className="flex items-center justify-center mt-5">
      <p className="mr-5 text-primary landing-text-sm">
        Don’t have an account?
      </p>

      <Button
        variant="ghost"
        size="3"
        className="text-primary font-semibold landing-text-sm"
        style={{}}
      >
        Sign Up
      </Button>
    </div>
  );
};

export default GoToSignupTextBox;
