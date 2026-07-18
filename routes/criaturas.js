const express = require('express');
const router = express.Router();
const supabase = require('../config/supabaseClient');

// 🎫 TICKET ÚNICO — Completa la ruta GET /criaturas
//
// La conexión ya existe (supabase, importado arriba).
// Tu trabajo es usarla para traer todas las filas de
// la tabla "criaturas" y devolverlas como respuesta.
//
// Pista: supabase.from('nombre_tabla').select('*') devuelve
// una promesa que resuelve un objeto con dos propiedades:
// { data, error } — data trae las filas, error trae el
// problema si algo salió mal.

router.get('/', async (req, res) => {
    // TODO — reemplaza esta línea:
    // 1. Usa supabase.from('criaturas').select('*')
    // 2. Guarda el resultado en una variable (destructuring: { data, error })
    // 3. Si hay error, responde con res.status(500).json({ error })
    // 4. Si no hay error, responde con res.json(data)

});

module.exports = router;