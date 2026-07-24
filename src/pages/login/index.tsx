import { useState, useEffect } from "react";
import { TextField, Box, Typography, Paper } from "@mui/material";
import logo from "../../assets/logo.png";
import AppButton from "../../components/Button";
import AppTextField from "../../components/TextField";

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

        <AppTextField label="Nome do grupo" value={groupName} />

        <AppTextField label="Seu nome" value={nickname} />

        <AppButton>Criar grupo</AppButton>

        <AppButton variantType="secondary">Entrar com Código</AppButton>
      </Paper>
    </Box>
  );
}
