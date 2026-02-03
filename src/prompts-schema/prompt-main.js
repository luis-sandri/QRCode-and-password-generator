import chalk from "chalk";

const mainPrompt = [
    {
        name: "select",
        description: chalk.yellow.italic("Escolha a ferramenta (1 para QRCODE ou 2 para PASSWORD"),
        pattern: /^[1-2]+/,
        message: chalk.red.bold("Escolha apenas entre 1 e 2"),
        required: true,
    },
];

export default mainPrompt;