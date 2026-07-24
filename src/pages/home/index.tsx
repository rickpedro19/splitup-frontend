import { useState } from "react";
import {
  Button,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from "@mui/material";
import logo from "../../assets/logo.png";

export default function Home() {
  const contasMensais = [
    {
      mes: "Janeiro",
      contas: [
        {
          nome: "Aluguel",
          valor: "R$ 1.500,00",
          pagoPor: "Rick",
          tipo: "fixa",
        },
        {
          nome: "Internet",
          valor: "R$ 120,00",
          pagoPor: "Paula",
          tipo: "fixa",
        },
        {
          nome: "Mercado",
          valor: "R$ 680,00",
          pagoPor: "Rick",
          tipo: "parcelada",
          parcela: "1/4",
        },
      ],
    },
    {
      mes: "Fevereiro",
      contas: [
        {
          nome: "Aluguel",
          valor: "R$ 1.500,00",
          pagoPor: "Rick",
          tipo: "fixa",
        },
        { nome: "Energia", valor: "R$ 210,00", pagoPor: "Paula", tipo: "fixa" },
        {
          nome: "Streaming",
          valor: "R$ 89,90",
          pagoPor: "Rick",
          tipo: "parcelada",
          parcela: "2/4",
        },
      ],
    },
    {
      mes: "Marco",
      contas: [
        {
          nome: "Aluguel",
          valor: "R$ 1.500,00",
          pagoPor: "Rick",
          tipo: "fixa",
        },
        { nome: "Agua", valor: "R$ 98,40", pagoPor: "Paula", tipo: "fixa" },
        {
          nome: "Farmacia",
          valor: "R$ 145,70",
          pagoPor: "Paula",
          tipo: "parcelada",
          parcela: "3/4",
        },
      ],
    },
  ];

  const [mesSelecionado, setMesSelecionado] = useState(contasMensais[0].mes);

  const handleChangeMes = (event: SelectChangeEvent) => {
    setMesSelecionado(event.target.value);
  };

  const contasDoMes =
    contasMensais.find((item) => item.mes === mesSelecionado)?.contas ?? [];

  return (
    <div className="h-screen flex flex-col bg-[#36393f] text-white">
      <div className="flex h-[136px] items-start justify-between bg-transparent p-4">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="SplitUP logo"
            className="h-10 max-w-[140px] w-auto object-contain"
          />
        </div>

        <div className="flex items-center">
          <Button
            variant="contained"
            sx={{
              borderRadius: "999px",
              backgroundColor: "#00c853",
              color: "#ffffff",
              textTransform: "none",
              fontWeight: 700,
              marginRight: "28px",
              "&:hover": { backgroundColor: "#00e676" },
            }}
          >
            Convidar
          </Button>

          <Button
            variant="contained"
            sx={{
              borderRadius: "999px",
              backgroundColor: "#7c4dff",
              color: "#ffffff",
              textTransform: "none",
              fontWeight: 700,
              "&:hover": { backgroundColor: "#9575ff" },
            }}
          >
            Sair
          </Button>
        </div>
      </div>

      <div className="flex-1 px-6 py-6">
        <div className="mx-auto flex w-full max-w-[90%] items-start gap-[10%]">
          <div className="w-[40%] rounded-[28px] bg-[#36393f] p-10">
            <div className="flex flex-col gap-10">
              <div className="mb-3 rounded-[24px] border border-[#66ffa633] bg-[linear-gradient(135deg,#4ade8022_0%,#40444b_45%,#35383e_100%)] px-8 py-9 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9fe6bc]">
                  Valor total
                </p>
                <p className="mt-4 text-[68px] font-black leading-none tracking-tight text-white">
                  R$ 0,00
                </p>
                <p className="mt-2 text-sm text-[#b7bcc6]">
                  Resumo geral da divisao atual
                </p>
              </div>

              <div
                className="flex min-h-[168px] items-center text-center gap-6 rounded-[22px] border border-[#ffffff12] bg-[#3a3d44] px-9 py-8 pl-[18px]"
                style={{ marginTop: "24px" }}
              >
                <div className="flex h-[96px] w-[96px] shrink-0 items-center justify-center rounded-full border-4 border-[#c8ced8] bg-[#50545d] text-center text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-[inset_0_0_0_6px_#2f3136]">
                  Foto
                </div>

                <div className="flex flex-1 flex-col justify-center pr-6">
                  <p className="text-xl font-semibold tracking-tight text-white">
                    Nome do usuario
                  </p>
                  <p className="mt-3 text-[34px] font-extrabold leading-none tracking-tight text-[#9fe6bc]">
                    R$ 0,00
                  </p>
                </div>
              </div>

              <div
                className="flex min-h-[168px] items-center text-center gap-6 rounded-[22px] border border-[#ffffff12] bg-[#3a3d44] px-9 py-8 pl-[18px]"
                style={{ marginTop: "24px" }}
              >
                <div className="flex h-[96px] w-[96px] shrink-0 items-center justify-center rounded-full border-4 border-[#c8ced8] bg-[#50545d] text-center text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-[inset_0_0_0_6px_#2f3136]">
                  Foto
                </div>

                <div className="flex flex-1 flex-col justify-center pr-6">
                  <p className="text-xl font-semibold tracking-tight text-white">
                    Nome do usuario
                  </p>
                  <p className="mt-3 text-[34px] font-extrabold leading-none tracking-tight text-[#9fe6bc]">
                    R$ 0,00
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex w-[100%] flex-col gap-10 rounded-[24px] bg-[#36393f] p-8">
            <div className="mx-auto flex w-fit justify-center">
              <Button
                variant="contained"
                sx={{
                  minHeight: "56px",
                  borderRadius: "18px",
                  width: "380px",
                  marginRight: "16px",
                  paddingX: "24px",
                  backgroundColor: "#00c853",
                  color: "#ffffff",
                  textTransform: "none",
                  fontWeight: 700,
                  "&:hover": { backgroundColor: "#00e676" },
                }}
              >
                Criar conta do mês
              </Button>

              <Button
                variant="contained"
                sx={{
                  minHeight: "56px",
                  borderRadius: "18px",
                  width: "380px",
                  marginRight: "16px",
                  paddingX: "24px",
                  backgroundColor: "#7c4dff",
                  color: "#ffffff",
                  textTransform: "none",
                  fontWeight: 700,
                  "&:hover": { backgroundColor: "#9575ff" },
                }}
              >
                Criar conta parcelada
              </Button>

              <Button
                variant="outlined"
                sx={{
                  minHeight: "56px",
                  borderRadius: "18px",
                  width: "380px",
                  paddingX: "24px",
                  borderColor: "#00c853",
                  color: "#00c853",
                  textTransform: "none",
                  fontWeight: 700,
                  "&:hover": { backgroundColor: "rgba(0, 200, 83, 0.08)" },
                }}
              >
                Criar conta fixa
              </Button>
            </div>

            <div
              className="w-[94%] self-center rounded-[20px] bg-[#36393f] px-9 py-8"
              style={{ marginTop: "24px" }}
            >
              <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#a8aeb8]">
                Contas do mês
              </p>

              <div className="mx-auto w-[92%]">
                <Select
                  value={mesSelecionado}
                  onChange={handleChangeMes}
                  fullWidth
                  displayEmpty
                  sx={{
                    borderRadius: "16px",
                    backgroundColor: "#40444b",
                    color: "#ffffff",
                    ".MuiOutlinedInput-notchedOutline": {
                      borderColor: "#ffffff1f",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#66ffa680",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#66ffa6",
                    },
                    ".MuiSvgIcon-root": {
                      color: "#ffffff",
                    },
                  }}
                >
                  {contasMensais.map((item) => (
                    <MenuItem key={item.mes} value={item.mes}>
                      {item.mes}
                    </MenuItem>
                  ))}
                </Select>
              </div>
            </div>

            <div
              className="w-[94%] self-center rounded-[20px] bg-[#36393f] px-9 py-8"
              style={{ marginTop: "24px" }}
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#a8aeb8]">
                  Contas de {mesSelecionado}
                </p>
                <p className="text-sm text-[#b7bcc6]">
                  {contasDoMes.length} item{contasDoMes.length !== 1 ? "s" : ""}
                </p>
              </div>

              <div className="mb-3 grid grid-cols-[1.2fr_0.9fr_0.8fr_0.8fr] gap-3 rounded-[14px] bg-[#2b2d31] px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#8f96a3]">
                <span className="text-center">Nome</span>
                <span className="text-center">Valor</span>
                <span className="text-center">Tipo</span>
                <span className="text-center">Pago por</span>
              </div>

              <div className="flex flex-col gap-3">
                {contasDoMes.map((conta) => (
                  <div
                    key={`${mesSelecionado}-${conta.nome}`}
                    className="grid grid-cols-[1.2fr_0.9fr_0.8fr_0.8fr] gap-3 rounded-[16px] border border-[#ffffff0d] bg-[#3a3d44] px-6 py-4 text-center text-sm text-white"
                  >
                    <span className="text-center font-semibold">
                      {conta.nome}
                    </span>
                    <span className="text-center text-[#9fe6bc]">
                      {conta.valor}
                    </span>
                    <span className="text-center text-[#d7dbe2]">
                      {conta.tipo === "parcelada" ? conta.parcela : "fixa"}
                    </span>
                    <span className="text-center text-[#d7dbe2]">
                      {conta.pagoPor}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
