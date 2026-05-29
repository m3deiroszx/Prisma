const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {
        const data = req.body;
        const escola = await prisma.escola.create({ data });
        res.status(201).json(escola);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao cadastrar escola', detalhe: error.message });
    }
};

const listar = async (req, res) => {
    try {
        const escolas = await prisma.escola.findMany({
            include: { alunos: true } 
        });
        res.status(200).json(escolas);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao listar escolas', detalhe: error.message });
    }
};

const buscarPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const escola = await prisma.escola.findUnique({
            where: { id: Number(id) },
            include: { alunos: true }
        });

        if (!escola) return res.status(404).json({ erro: 'Escola não encontrada' });

        res.status(200).json(escola);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar escola', detalhe: error.message });
    }
};

const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const escola = await prisma.escola.update({
            where: { id: Number(id) },
            data
        });

        res.status(200).json(escola);
    } catch (error) {
        res.status(404).json({ erro: 'Escola não encontrada', detalhe: error.message });
    }
};

const deletar = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.escola.delete({
            where: { id: Number(id) }
        });

        res.status(200).json({ mensagem: 'Escola deletada' });
    } catch (error) {
        res.status(404).json({ erro: 'Escola não encontrada', detalhe: error.message });
    }
};

module.exports = { cadastrar, listar, buscarPorId, atualizar, deletar };