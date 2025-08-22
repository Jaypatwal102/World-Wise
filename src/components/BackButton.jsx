import { useNavigate } from "react-router-dom";
import Button from "./Button";

function BackButton() {
  const naviagate = useNavigate();
  return (
    <Button
      type="back"
      onClick={(e) => {
        e.preventDefault();
        naviagate(-1);
      }}
    >
      &larr; Back
    </Button>
  );
}

export default BackButton;
