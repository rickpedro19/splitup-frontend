import { Button } from "@mui/material";
import type { ButtonProps } from "@mui/material";

type AppButtonProps = ButtonProps & {
  variantType?: "primary" | "secondary";
};
export default function AppButton({
  variantType = "primary",
  sx,
  ...props
}: AppButtonProps) {
  const styles = {
    primary: {
      backgroundColor: "#00c853",

      "&:hover": {
        backgroundColor: "#00e676",
      },
    },

    secondary: {
      borderColor: "#7c4dff",
      color: "#7c4dff",

      "&:hover": {
        backgroundColor: "rgba(124, 77, 255, 0.08)",
        borderColor: "#7c4dff",
      },
    },
  };
  return (
    <Button
      variant={variantType === "primary" ? "contained" : "outlined"}
      sx={{
        borderRadius: "999px",
        ...styles[variantType],
        ...sx,
      }}
      {...props}
    />
  );
}
