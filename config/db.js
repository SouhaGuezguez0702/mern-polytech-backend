const mongoose = require ('mongoose') ;
async function connectDB ( uri) {
if (! uri ) {
throw new Error ("L’URI MongoDB est manquant dans les variables d’ environnement (. env )"
) ;
}
await mongoose . connect (uri , {
autoIndex : true // Génère automatiquement les index (ex: unique ) en dé veloppement
}) ;
console.log(`Connexion MongoDB reussie -> hote : ${mongoose.connection.host}, base : ${mongoose.connection.name}`);
}
module . exports = connectDB ;