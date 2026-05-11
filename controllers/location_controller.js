const db = require('../config/db');

exports.getLocation = (req, res) => {

    const sql = 'SELECT num_loc, nom_loc, design_voiture, nombre_de_jour, taux_journalier, taux_journalier * nombre_de_jour AS loyer FROM location';

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};

exports.getLocationStat = (req, res) => {

    const sql = 'SELECT SUM(taux_journalier * nombre_de_jour) AS loyer_total, MIN(taux_journalier * nombre_de_jour) AS loyer_minimal, MAX(taux_journalier * nombre_de_jour) AS loyer_maximal FROM location';

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};

exports.getLocationById = (req, res) => {

    const { id } = req.params;

    const sql = 'SELECT nom_loc, design_voiture, nombre_de_jour, taux_journalier, taux_journalier * nombre_de_jour AS loyer FROM location WHERE num_loc = ?';

    db.query(sql,[id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};

exports.addLocation = (req, res) => {

    const {
        nom_loc,
        design_voiture,
        nombre_de_jour,
        taux_journalier
    } = req.body;

    const sql = `
        INSERT INTO location
        (
            nom_loc,
            design_voiture,
            nombre_de_jour,
            taux_journalier
        )
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            nom_loc,
            design_voiture,
            nombre_de_jour,
            taux_journalier
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: 'Location ajoutée avec succès',
                result
            });
        }
    );
};


exports.updateLocation = (req, res) => {

    const { id } = req.params;

    const fields = [];
    const values = [];

    if (req.body.nom_loc !== undefined) {
        fields.push('nom_loc = ?');
        values.push(req.body.nom_loc);
    }

    if (req.body.design_voiture !== undefined) {
        fields.push('design_voiture = ?');
        values.push(req.body.design_voiture);
    }

    if (req.body.nombre_de_jour !== undefined) {
        fields.push('nombre_de_jour = ?');
        values.push(req.body.nombre_de_jour);
    }

    if (req.body.taux_journalier !== undefined) {
        fields.push('taux_journalier = ?');
        values.push(req.body.taux_journalier);
    }

    if (fields.length === 0) {
        return res.status(400).json({
            message: 'Aucune donnée à modifier'
        });
    }

    const sql = `
        UPDATE location
        SET ${fields.join(', ')}
        WHERE num_loc = ?
    `;

    values.push(id);

    db.query(sql, values, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: 'Location modifiée avec succès',
            result
        });
    });
};


exports.deleteLocation = (req, res) => {

    const { id } = req.params;

    const sql = `
        DELETE FROM location
        WHERE num_loc = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: 'Location supprimée avec succès',
            result
        });
    });
};