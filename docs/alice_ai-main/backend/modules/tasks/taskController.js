import Task from './taskModel.js';

// Créer une tâche
export async function createTask(req, res) {
    try {
        const { title, description, dueDate, priority, project, tags } = req.body;
        const task = await Task.create({
            user: req.user._id,
            title,
            description,
            dueDate,
            priority,
            project,
            tags,
        });
        res.status(201).json(task);
    } catch (error) {
    res.status(400).json({ statusCode: 400, message: 'Erreur lors de la création de la tâche', error: error.message });
    }
}

// Obtenir toutes les tâches de l'utilisateur
export async function getTasks(req, res) {
    try {
        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limitRaw = parseInt(req.query.limit) || 20;
        const limit = Math.min(Math.max(limitRaw, 1), 100);
        const skip = (page - 1) * limit;
        const search = (req.query.search || '').trim();
        const tags = req.query.tags ? String(req.query.tags).split(',').map(t => t.trim()).filter(Boolean) : [];
        const status = req.query.status ? String(req.query.status).split(',') : [];
        const priority = req.query.priority ? String(req.query.priority).split(',') : [];
        const sortParam = (req.query.sort || 'dueDate'); // par défaut dueDate asc
        const allowedSort = ['dueDate', 'createdAt', 'priority', 'title'];
        let sort = {};
        const field = sortParam.replace('-', '');
        if (allowedSort.includes(field)) {
            sort[field] = sortParam.startsWith('-') ? -1 : 1;
        } else {
            sort = { dueDate: 1, createdAt: -1 };
        }

        const query = { user: req.user._id };
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }
        if (tags.length) query.tags = { $all: tags };
        if (status.length) {
            // status logique : completed/incomplete
            const statusSet = new Set(status);
            if (statusSet.has('completed') && !statusSet.has('incomplete')) query.isCompleted = true;
            else if (!statusSet.has('completed') && statusSet.has('incomplete')) query.isCompleted = false;
        }
        if (priority.length) query.priority = { $in: priority };

        const [total, tasks] = await Promise.all([
            Task.countDocuments(query),
            Task.find(query)
                .sort(sort)
                .skip(skip)
                .limit(limit)
                .lean()
        ]);

        const hasNext = page * limit < total;
        res.status(200).json({ data: tasks, meta: { page, limit, total, hasNext } });
    } catch (error) {
        res.status(500).json({ statusCode: 500, message: 'Erreur lors de la récupération des tâches', error: error.message });
    }
}

// Obtenir les tâches pour le widget Dashboard (ex: aujourd'hui ou urgentes non complétées)
export async function getDashboardTasks(req, res) {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        const tasks = await Task.find({
            user: req.user._id,
            isCompleted: false,
            $or: [
                { dueDate: { $gte: today, $lt: tomorrow } },
                { priority: 'high', dueDate: { $exists: true, $gte: today } },
                { priority: 'high', dueDate: { $exists: false } }
            ]
        }).sort({ priority: -1, dueDate: 1 }).limit(5).lean();

        const total = tasks.length;
        res.status(200).json({
            data: tasks,
            meta: { page: 1, limit: total, total, hasNext: false }
        });
    } catch (error) {
    res.status(500).json({ statusCode: 500, message: 'Erreur lors de la récupération des tâches du dashboard', error: error.message });
    }
}


// Mettre à jour une tâche (ex: marquer comme complétée)
export async function updateTask(req, res) {
    try {
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            req.body,
            { new: true, runValidators: true }
        );
    if (!task) return res.status(404).json({ statusCode: 404, message: 'Tâche non trouvée' });
        res.status(200).json(task);
    } catch (error) {
    res.status(400).json({ statusCode: 400, message: 'Erreur lors de la mise à jour de la tâche', error: error.message });
    }
}

// Supprimer une tâche
export async function deleteTask(req, res) {
    try {
        const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ statusCode: 404, message: 'Tâche non trouvée' });
    res.status(200).json({ message: 'Tâche supprimée avec succès' });
    } catch (error) {
    res.status(500).json({ statusCode: 500, message: 'Erreur lors de la suppression de la tâche', error: error.message });
    }
}