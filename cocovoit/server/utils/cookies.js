// Renvoie la valeur d'un cookie de la requête, ou undefined s'il est absent
export const lireCookie = (req, nom) => {
    const cookies = (req.headers.cookie ?? '').split('; ');
    const cookie = cookies.find((c) => c.startsWith(`${nom}=`));
    return cookie?.slice(nom.length + 1);
};
