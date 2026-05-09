export const allAccess = (req, res) => {
  res.status(200).send("Contenido público.");
};

export const userBoard = (req, res) => {
  res.status(200).send("Contenido para usuario.");
};

export const adminBoard = (req, res) => {
  res.status(200).send("Contenido para administrador.");
};

export const moderatorBoard = (req, res) => {
  res.status(200).send("Contenido para moderador.");
};