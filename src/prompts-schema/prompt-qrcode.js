import chalk from "chalk";

const promptQRCode = [
    {
        name: "link",
        description: chalk.yellow.italic("Digite o link para gerar o QR Code: "),
    },
    {
        name: "type",
        description: chalk.yellow.italic("Escolha entre o tipo de QRCODE (1 - NORMAL ou 2 - TERMINAL"),
        pattern: /^[1-2]+$/,
        message: chalk.red.bold("Escolha apenas entre 1 e 2"),
        required: true
    }
];

export default promptQRCode;