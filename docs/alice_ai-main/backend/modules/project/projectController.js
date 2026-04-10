import Project from './projectModel.js';
import Task from '../tasks/taskModel.js';

// Créer un projet
export async function createProject(req, res) { 
    const { name, description } = req.body;

    if (!name) {
    return res.status(400).json({ statusCode: 400, message: 'Le nom du projet est requis.' });
    }

    try {
        const project = new Project({
            user: req.user._id,
            name,
            description
        });

        await project.save();
    res.status(201).json(project);
    } catch (error) {
    res.status(500).json({ statusCode: 500, message: 'Erreur lors de la création du projet', error: error.message });
    }
 }

// Obtenir tous les projets
export async function getProjects(req, res) { 
    try {
        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limitRaw = parseInt(req.query.limit) || 20;
        const limit = Math.min(Math.max(limitRaw, 1), 100);
        const skip = (page - 1) * limit;
        const search = (req.query.search || '').trim();
        const status = req.query.status ? String(req.query.status).split(',').map(s => s.trim()).filter(Boolean) : [];
        const sortParam = (req.query.sort || '-updatedAt');
        const allowedSort = ['createdAt', 'updatedAt', 'name'];
        let sort = {};
        const field = sortParam.replace('-', '');
        if (allowedSort.includes(field)) {
            sort[field] = sortParam.startsWith('-') ? -1 : 1;
        } else {
            sort = { updatedAt: -1 };
        }

        const query = { user: req.user._id };
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }
        if (status.length) query.status = { $in: status };

        const [total, projects] = await Promise.all([
            Project.countDocuments(query),
            Project.find(query)
                .sort(sort)
                .skip(skip)
                .limit(limit)
                .lean()
        ]);

        const hasNext = page * limit < total;
        res.status(200).json({ data: projects, meta: { page, limit, total, hasNext } });
    } catch (error) {
        res.status(500).json({ statusCode: 500, message: 'Erreur lors de la récupération des projets', error: error.message });
    }
}

// Obtenir les projets pour le widget Dashboard (ex: actifs avec nombre de tâches en cours)
export async function getDashboardProjects(req, res) {
    try {
        let projects = await Project.find({ user: req.user._id, status: 'active' })
            .sort({ updatedAt: -1 })
            .limit(3)
            .lean();

        projects = await Promise.all(projects.map(async (project) => {
            const openTasksCount = await Task.countDocuments({ project: project._id, isCompleted: false });
            return { ...project, openTasksCount };
        }));

        const total = projects.length;
        res.status(200).json({
            data: projects,
            meta: { page: 1, limit: total, total, hasNext: false }
        });
    } catch (error) {
    res.status(500).json({ statusCode: 500, message: 'Erreur lors de la récupération des projets du dashboard', error: error.message });
    }
}
// ... (updateProject, deleteProject)

// Mettre à jour un projet
export async function updateProject(req, res) {
    const { id } = req.params;
    const { name, description, status } = req.body;

    if (!name) {
    return res.status(400).json({ statusCode: 400, message: 'Le nom du projet est requis.' });
    }

    try {
        const project = await Project.findByIdAndUpdate(
            id,
            { name, description, status },
            { new: true, runValidators: true }
        );

        if (!project) {
            return res.status(404).json({ statusCode: 404, message: 'Projet non trouvé.' });
        }

        res.status(200).json(project);
    } catch (error) {
    res.status(500).json({ statusCode: 500, message: 'Erreur lors de la mise à jour du projet', error: error.message });
    }
}


// Supprimer un projet
export async function deleteProject(req, res) {
    const { id } = req.params;

    try {
        const project = await Project.findByIdAndDelete(id);

        if (!project) {
            return res.status(404).json({ statusCode: 404, message: 'Projet non trouvé.' });
        }

        // Supprimer les tâches associées
        await Task.deleteMany({ project: id });

        res.status(200).json({ message: 'Projet et ses tâches supprimés avec succès.' });
    } catch (error) {
    res.status(500).json({ statusCode: 500, message: 'Erreur lors de la suppression du projet', error: error.message });
    }
}