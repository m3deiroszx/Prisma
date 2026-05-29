const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {
        const data = req.body;
        const item = await prisma.usuario.create({ data });
        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao cadastrar usuário', detalhe: error.message });
    }
};

const listar = async (req, res) => {
    try {
        const items = await prisma.usuario.findMany();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao listar usuários', detalhe: error.message });
    }
};

const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const usuario = await prisma.usuario.update({
            where: { id: Number(id) },
            data
        });

        res.status(200).json(usuario);
    } catch (error) {
        res.status(404).json({ erro: 'Usuário não encontrado', detalhe: error.message });
    }
};

const deletar = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.usuario.delete({
            where: { id: Number(id) }
        });

        res.status(200).json({ mensagem: 'Usuário deletado' });
    } catch (error) {
        res.status(404).json({ erro: 'Usuário não encontrado', detalhe: error.message });
    }
};

module.exports = { cadastrar, listar, atualizar, deletar };