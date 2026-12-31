// Nom du cookie qui contient le token de session
export const COOKIE_SESSION = 'session';

export const lireCookie = (req, nom) => {
    const cookies = (req.headers.cookie ?? '').split('; ');
    const cookie = cookies.find((c) => c.startsWith(`${nom}=`));
    return cookie?.slice(nom.length + 1);
};
