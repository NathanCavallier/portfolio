import { Note } from './noteModel.js';

// Créer une note (pour le widget "Note Rapide" ou autre)
export async function createNote(req, res) {
    try {
        const { title, content, type, tags, project, isPinned } = req.body;
        if (!content) { // Pour une note rapide, seul le contenu est essentiel
            return res.status(400).json({ statusCode: 400, message: 'Le contenu de la note est requis.' });
        }
        const note = await Note.create({
            user: req.user._id,
            title: title || `Note du ${new Date().toLocaleDateString()}`, // Titre par défaut
            content,
            type,
            tags,
            project,
            isPinned: isPinned || (type === 'idea'), // Épingler les idées par défaut ?
        });
    res.status(201).json(note);
    } catch (error) {
    res.status(400).json({ statusCode: 400, message: 'Erreur lors de la création de la note', error: error.message });
    }
}

// Ajouter une note rapide (widget)
export async function addQuickNote(req, res) {
    try {
        const { content } = req.body;
        if (!content) {
            return res.status(400).json({ statusCode: 400, message: 'Le contenu de la note rapide est requis.' });
        }
        const note = await Note.create({
            user: req.user._id,
            content,
            type: 'quick', // Type pour une note rapide
            isPinned: false // Par défaut, les notes rapides ne sont pas épinglées
        });
    res.status(201).json(note);
    } catch (error) {
    res.status(400).json({ statusCode: 400, message: 'Erreur lors de l\'ajout de la note rapide', error: error.message });
    }
}

// Obtenir les notes pour le dashboard (ex: les dernières ou épinglées)
export async function getDashboardNotes(req, res) {
    try {
        const notes = await Note.find({ user: req.user._id })
            .sort({ isPinned: -1, updatedAt: -1 })
            .limit(3)
            .lean();
        const data = notes;
        const total = notes.length;
        res.status(200).json({
            data,
            meta: { page: 1, limit: total, total, hasNext: false }
        });
    } catch (error) {
    res.status(500).json({ statusCode: 500, message: 'Erreur lors de la récupération des notes du dashboard', error: error.message });
    }
}


// Obtenir toutes les notes de l'utilisateur
export async function getNotes(req, res) {
    try {
        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limitRaw = parseInt(req.query.limit) || 20;
        const limit = Math.min(Math.max(limitRaw, 1), 100);
        const search = (req.query.search || '').trim();
        const tags = req.query.tags ? String(req.query.tags).split(',').map(t => t.trim()).filter(Boolean) : [];
        const sortParam = (req.query.sort || '-updatedAt'); // ex: 'createdAt' ou '-createdAt'
        // Whitelist des champs triables
        const allowedSort = ['createdAt', 'updatedAt', 'title'];
        let sort = {};
        const field = sortParam.replace('-', '');
        if (allowedSort.includes(field)) {
            sort[field] = sortParam.startsWith('-') ? -1 : 1;
        } else {
            sort = { updatedAt: -1 };
        }
        const skip = (page - 1) * limit;

        const query = { user: req.user._id };
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { content: { $regex: search, $options: 'i' } }
            ];
        }
        if (tags.length) {
            query.tags = { $all: tags };
        }

        const [total, notes] = await Promise.all([
            Note.countDocuments(query),
            Note.find(query)
                .sort(sort)
                .skip(skip)
                .limit(limit)
                .lean()
        ]);

        const hasNext = page * limit < total;

        res.status(200).json({
            data: notes,
            meta: { page, limit, total, hasNext }
        });
    } catch (error) {
        res.status(500).json({ statusCode: 500, message: 'Erreur lors de la récupération des notes', error: error.message });
    }
}

// Mettre à jour une note
export async function updateNote(req, res) {
    try {
        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            req.body,
            { new: true } // Retourner la note mise à jour
        );
        if (!note) {
            return res.status(404).json({ statusCode: 404, message: 'Note non trouvée ou vous n\'êtes pas autorisé à la modifier.' });
        }
        res.status(200).json(note);
    }
    catch (error) {
        res.status(400).json({ statusCode: 400, message: 'Erreur lors de la mise à jour de la note', error: error.message });
    }   
}

// Supprimer une note
export async function deleteNote(req, res) {
    try {
        const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        if (!note) {
            return res.status(404).json({ statusCode: 404, message: 'Note non trouvée ou vous n\'êtes pas autorisé à la supprimer.' });
        }
        res.status(200).json({ message: 'Note supprimée avec succès.' });
    }
    catch (error) {
        res.status(400).json({ statusCode: 400, message: 'Erreur lors de la suppression de la note', error: error.message });
    }
}