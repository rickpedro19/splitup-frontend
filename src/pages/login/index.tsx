import { useState, useEffect } from "react";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import logo from "../../assets/logo.png";

export default function Login() {
  const [groupName, setGroupName] = useState("");
  const [nickname, setNickname] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("nickname");
    if (saved) setNickname(saved);
  }, []);

  const handleCreate = () => {
    if (!groupName || !nickname) return;

    localStorage.setItem("nickname", nickname);

    console.log({ groupName, nickname });
    // chamar API depois
  };

  return (
    <Box
      className="h-screen flex items-center justify-center text-white p-4 overflow-hidden"
      sx={{ backgroundColor: "#36393f" }}
    >
      <Paper
        elevation={8}
        className="w-96 rounded-2xl border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.35)]"
        sx={{
          padding: 4,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          backgroundColor: "#2f3136",
        }}
      >
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          flexDirection="column"
          gap={1}
        >
          <Box
            component="img"
            src={logo}
            alt="SplitUP logo"
            sx={{ width: 230, maxWidth: "100%" }}
          />
          <Typography
            variant="body1"
            sx={{ color: "#b9bbbe", fontSize: "15px", fontWeight: 500 }}
            align="center"
          >
            Divida contas com amigos de forma simples
          </Typography>
        </Box>

        <TextField
          label="Nome do grupo"
          fullWidth
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
          InputLabelProps={{ style: { color: "#b9bbbe" } }}
          sx={{
            borderRadius: "18px",
            backgroundColor: "#202225",
            "& .MuiOutlinedInput-root": {
              color: "#ffffff",
              "& fieldset": { borderColor: "rgba(255, 255, 255, 0.1)" },
              "&:hover fieldset": { borderColor: "#00c853" },
              "&.Mui-focused fieldset": { borderColor: "#7c4dff" },
            },
          }}
        />

        <TextField
          label="Seu nome"
          fullWidth
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          InputLabelProps={{ style: { color: "#b9bbbe" } }}
          sx={{
            borderRadius: "18px",
            backgroundColor: "#202225",
            "& .MuiOutlinedInput-root": {
              color: "#ffffff",
              "& fieldset": { borderColor: "rgba(255, 255, 255, 0.1)" },
              "&:hover fieldset": { borderColor: "#00c853" },
              "&.Mui-focused fieldset": { borderColor: "#7c4dff" },
            },
          }}
        />

        <Button
          variant="contained"
          fullWidth
          onClick={handleCreate}
          sx={{
            borderRadius: "999px",
            py: 1.5,
            mt: 1,
            backgroundColor: "#00c853",
            color: "#ffffff",
            fontWeight: 700,
            "&:hover": {
              backgroundColor: "#00e676",
            },
          }}
        >
          Criar grupo
        </Button>

        <Button
          variant="outlined"
          fullWidth
          sx={{
            borderRadius: "999px",
            py: 1.5,
            color: "#7c4dff",
            borderColor: "#7c4dff",
            "&:hover": {
              backgroundColor: "rgba(124, 77, 255, 0.08)",
              borderColor: "#7c4dff",
            },
          }}
        >
          Entrar com código
        </Button>
      </Paper>
    </Box>
  );
}
