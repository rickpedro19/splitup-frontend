import { TextField } from "@mui/material";
import type { TextFieldProps } from "@mui/material";

export default function AppTextField({ sx, ...props }: TextFieldProps) {
  return (
    <TextField
      {...props}
      InputLabelProps={{ style: { color: "#b9bbbe" } }}
      sx={{
        borderRadius: "18px",
        backgroundColor: "#202225",

        "& .MuiOutlinedInput-root": {
          color: "#ffffff",

          "& fieldset": {
            borderColor: "rgba(255,255,255,0.1)",
          },

          "&:hover fieldset": {
            borderColor: "#00c853",
          },

          "&.Mui-focused fieldset": {
            borderColor: "#7c4dff",
          },
        },

        ...sx,
      }}
    />
  );
}
