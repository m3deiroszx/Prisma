const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {
        const data = req.body; 
        const aluno = await prisma.aluno.create({ data });
        res.status(201).json(aluno);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao cadastrar aluno', detalhe: error.message });
    }
};

const listar = async (req, res) => {
    try {
        const alunos = await prisma.aluno.findMany({
            include: { escola: true } 
        });
        res.status(200).json(alunos);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao listar alunos', detalhe: error.message });
    }
};

const buscarPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const aluno = await prisma.aluno.findUnique({
            where: { id: Number(id) },
            include: { escola: true }
        });

        if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });

        res.status(200).json(aluno);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar aluno', detalhe: error.message });
    }
};

const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const aluno = await prisma.aluno.update({
            where: { id: Number(id) },
            data
        });

        res.status(200).json(aluno);
    } catch (error) {
        res.status(404).json({ erro: 'Aluno não encontrado', detalhe: error.message });
    }
};

const deletar = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.aluno.delete({
            where: { id: Number(id) }
        });

        res.status(200).json({ mensagem: 'Aluno deletado' });
    } catch (error) {
        res.status(404).json({ erro: 'Aluno não encontrado', detalhe: error.message });
    }
};

module.exports = { cadastrar, listar, buscarPorId, atualizar, deletar };