import personas from "../persons.js";
const person = personas;

// Get People
export const GetPeople = (req, res) => {
  res.status(200).json(person);
}

// @desc Get People with limit
// @route Get /api/people
export const GetPeopleLimit = (req, res) => {

  const limit = parseInt(req.query.limit);

  if (!isNaN(limit) && limit > 0) {
    res.status(200).json(person.slice(0, limit));
  }else{
    res.status(200).json(person);
  }
  
}

// Get a Person
// @route Get /api/people/:id
export const GetAPerson = (req, res, next) => {
  
  const idParams = parseInt(req.params.id);
  const personFound = person.find(item => item.id === idParams);

  if (!personFound) {
    const error = new Error(`A person with the id of ${isNaN(idParams)? "Incorrect": idParams} was not found.`);
    error.status = 404;
    next(error);
  }
    
  res.status(200).json(personFound);
  
}

// @desc Post Person
// @route Post /api/people
export const PostPerson = (req, res, next) => {

  if (req.url === "/" && req.method === "POST") {
    person.push({
      id: req.body.id,
      nombre: req.body.nombre,
      edad: req.body.edad,
      direccion: req.body.direccion,
      telefono: req.body.telefono,
      email: req.body.email,
      profesion: req.body.profesion,
      estadoCivil: req.body.estadoCivil
    })    
    res.status(200).send(person);
  }else{
    const error = new Error(`A person with the id of ${isNaN(idParams)? "Incorrect": idParams} was not found.`);
    error.status = 404;
    next(error);
  }
  
}

// @desc Put Person
// @route Put /api/people/:id
export const PutPerson = (req, res, next) => {

  const id = parseInt(req.params.id);
  const foundPerson = person.find(item => item.id === id);
  
  if (!foundPerson) {
    const error = new Error(`A person with the id of ${isNaN(idParams)? "Incorrect": idParams} was not found.`);
    error.status = 404;
    next(error);
  }

  foundPerson.nombre = req.body.nombre
  foundPerson.edad = req.body.edad
  foundPerson.direccion = req.body.direccion
  foundPerson.telefono = req.body.telefono
  foundPerson.email = req.body.email
  foundPerson.profesion = req.body.profesion
  foundPerson.estadoCivil = req.body.estadoCivil

  res.status(200).json(foundPerson);

}

// @desc Delete Person
// @route Delete /api/people/:id
export const DeletePerson = (req, res) => {
  const id = parseInt(req.params.id);
  if (id > 0 && id < person.length) {
    res.status(200).json(person.filter(item => item.id !== id));
  }else{
    return res
    .status(404)
    .json({ msg: `A person with the ID ${id} wasn't found.` });
  }
}